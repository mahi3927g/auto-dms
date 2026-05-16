import { prisma } from "../config/prisma.js";

import {
  enqueueDelivery
} from "../workers/dm.worker.js";

import {
  generateDmResponse
} from "./ai.service.js";

import {
  checkIfFollower,
  likeComment,
  sendPublicReply
} from "./meta.service.js";

type CommentEvent = {
  instagramUserId: string;

  commentId: string;

  mediaId?: string;

  text: string;

  username: string;

  commenterId?: string;
};

type DMEvent = {
  instagramUserId: string;

  senderId: string;

  text: string;
};

function matchesCampaign(
  comment: CommentEvent,
  campaign: {
    triggerAnyComment: boolean;

    keywords: string[];

    targetMediaIds: string[];
  }
) {
  /**
   * Media filter
   */
  if (
    campaign.targetMediaIds.length &&
    (
      !comment.mediaId ||
      !campaign.targetMediaIds.includes(comment.mediaId)
    )
  ) {
    return false;
  }

  /**
   * Any comment trigger
   */
  if (campaign.triggerAnyComment) {
    return true;
  }

  const lower =
    comment.text.toLowerCase();

  return campaign.keywords.some(
    (keyword) =>
      lower.includes(
        keyword.toLowerCase()
      )
  );
}

/**
 * COMMENT AUTOMATION ENGINE
 */
export async function processInstagramComment(
  comment: CommentEvent
) {
  const account =
    await prisma.instagramAccount.findFirst({
      where: {
        instagramUserId:
          comment.instagramUserId
      }
    });

  if (!account) {
    return;
  }

  /**
   * Activity log
   */
  await prisma.activity.create({
    data: {
      userId: account.userId,

      type: "COMMENT_RECEIVED",

      message:
        `@${comment.username}: ${comment.text}`,

      metadata: comment
    }
  });

  /**
   * Blacklist check
   */
  const blacklisted =
    await prisma.blacklistEntry.findUnique({
      where: {
        userId_username: {
          userId: account.userId,

          username: comment.username
        }
      }
    });

  if (blacklisted) {
    return;
  }

  /**
   * Fetch campaigns
   */
  const campaigns =
    await prisma.campaign.findMany({
      where: {
        userId: account.userId,

        instagramAccountId: account.id,

        status: "ACTIVE"
      },

      include: {
        messageSteps: {
          orderBy: {
            order: "asc"
          }
        },

        workflowNodes: {
          include: {
            buttons: true
          }
        }
      }
    });

  for (const campaign of campaigns) {
    /**
     * Trigger match
     */
    if (
      !matchesCampaign(
        comment,
        campaign
      )
    ) {
      continue;
    }

    /**
     * Create/update lead
     */
    const lead =
      await prisma.lead.upsert({
        where: {
          userId_instagramAccountId_username: {
            userId: account.userId,

            instagramAccountId:
              account.id,

            username:
              comment.username
          }
        },

        create: {
          userId: account.userId,

          instagramAccountId:
            account.id,

          instagramUserId:
            comment.commenterId,

          username:
            comment.username,

          firstComment:
            comment.text,

          sourceMediaId:
            comment.mediaId
        },

        update: {
          lastCommentAt:
            new Date(),

          sourceMediaId:
            comment.mediaId
        }
      });

    /**
     * Spam protection
     */
    if (
      campaign.spamProtection &&
      campaign.cooldownSeconds > 0
    ) {
      const recent =
        await prisma.delivery.findFirst({
          where: {
            campaignId:
              campaign.id,

            leadId: lead.id,

            createdAt: {
              gte: new Date(
                Date.now() -
                campaign.cooldownSeconds *
                  1000
              )
            }
          }
        });

      if (recent) {
        continue;
      }
    }

    /**
     * Like comment
     */
    try {
      await likeComment(
        account.id,
        comment.commentId
      );
    } catch {}

    /**
     * Public reply
     */
    if (
      campaign.publicReplyEnabled &&
      campaign.publicReplyMessage
    ) {
      try {
        await sendPublicReply(
          account.id,

          comment.commentId,

          campaign.publicReplyMessage
            .replaceAll(
              "{username}",
              comment.username
            )
        );
      } catch {}
    }

    /**
     * Follow gate
     */
    if (campaign.requireFollow) {
      const isFollower =
        await checkIfFollower(
          account.id,
          comment.username
        );

      await prisma.lead.update({
        where: {
          id: lead.id
        },

        data: {
          isFollower
        }
      });

      if (!isFollower) {
        /**
         * Ask user to follow first
         */
        const followMessage =
          `Hey ${comment.username} 👋\n\nPlease follow our Instagram page first to unlock the resource.`;

        const delivery =
          await prisma.delivery.create({
            data: {
              campaignId:
                campaign.id,

              leadId: lead.id,

              commentId:
                comment.commentId,

              messageBody:
                followMessage
            }
          });

        enqueueDelivery(
          delivery.id,
          new Date()
        );

        continue;
      }
    }

    /**
     * Workflow engine
     */
    if (
      campaign.workflowEnabled &&
      campaign.workflowNodes.length
    ) {
      const firstMessage =
        campaign.workflowNodes.find(
          (node) =>
            node.type ===
            "MESSAGE"
        );

      if (firstMessage?.body) {
        const body =
          firstMessage.body.replaceAll(
            "{username}",
            comment.username
          );

        const delivery =
          await prisma.delivery.create({
            data: {
              campaignId:
                campaign.id,

              leadId: lead.id,

              commentId:
                comment.commentId,

              messageBody:
                body
            }
          });

        enqueueDelivery(
          delivery.id,
          new Date()
        );
      }

      continue;
    }

    /**
     * Legacy message steps
     */
    for (const step of campaign.messageSteps) {
      const templated =
        step.body.replaceAll(
          "{username}",
          comment.username
        );

      const body =
        campaign.aiEnabled
          ? await generateDmResponse({
              username:
                comment.username,

              comment:
                comment.text,

              fallback:
                templated
            })
          : templated;

      const scheduledFor =
        new Date(
          Date.now() +
          step.delaySeconds *
            1000
        );

      const delivery =
        await prisma.delivery.create({
          data: {
            campaignId:
              campaign.id,

            leadId:
              lead.id,

            commentId:
              comment.commentId,

            messageBody:
              body,

            scheduledFor
          }
        });

      enqueueDelivery(
        delivery.id,
        scheduledFor
      );

      await prisma.activity.create({
        data: {
          userId:
            account.userId,

          type:
            "DM_QUEUED",

          message:
            `Queued DM to @${comment.username}`
        }
      });
    }
  }
}

/**
 * DM FLOW ENGINE
 */
export async function processInstagramDM(
  event: DMEvent
) {
  const account =
    await prisma.instagramAccount.findFirst({
      where: {
        instagramUserId:
          event.instagramUserId
      }
    });

  if (!account) {
    return;
  }

  /**
   * Future:
   * - button replies
   * - flow continuation
   * - email capture
   * - tag assignment
   * - AI chat
   */

  await prisma.activity.create({
    data: {
      userId: account.userId,

      type: "COMMENT_RECEIVED",

      message:
        `DM received: ${event.text}`,

      metadata: event
    }
  });
}