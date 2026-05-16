import type { CampaignInput, CampaignPatchInput } from "@instadm/shared";
import { prisma } from "../config/prisma.js";

export async function listCampaigns(userId: string) {
  return prisma.campaign.findMany({
    where: { userId },
    include: {
      messageSteps: {
        orderBy: { order: "asc" }
      },
      instagramAccount: true
    },
    orderBy: { updatedAt: "desc" }
  });
}

export async function createCampaign(
  userId: string,
  input: CampaignInput
) {
  const campaign = await prisma.campaign.create({
    data: {
      userId,
      instagramAccountId:
        input.instagramAccountId,
      name: input.name,
      status: input.status,
      triggerAnyComment:
        input.triggerAnyComment,
      keywords: input.keywords.map(
        (keyword) =>
          keyword.toLowerCase()
      ),
      targetMediaIds:
        input.targetMediaIds,
      cooldownSeconds:
        input.cooldownSeconds,
      aiEnabled: input.aiEnabled,
      spamProtection:
        input.spamProtection,
      messageSteps: {
        create: input.messageSteps
      }
    },
    include: {
      messageSteps: true
    }
  });

  await prisma.activity.create({
    data: {
      userId,
      type: "CAMPAIGN_CREATED",
      message: `Created ${campaign.name}`
    }
  });

  return campaign;
}

export async function updateCampaign(
  userId: string,
  id: string,
  input: CampaignPatchInput
) {
  const {
    messageSteps,
    ...campaignData
  } = input;

  return prisma.$transaction(
    async (tx) => {
      if (messageSteps) {
        await tx.messageStep.deleteMany({
          where: {
            campaignId: id
          }
        });
      }

      return tx.campaign.update({
        where: { id, userId },

        data: {
          ...campaignData,

          keywords:
            campaignData.keywords?.map(
              (keyword) =>
                keyword.toLowerCase()
            ),

          messageSteps: messageSteps
            ? {
                create: messageSteps
              }
            : undefined
        },

        include: {
          messageSteps: {
            orderBy: {
              order: "asc"
            }
          }
        }
      });
    }
  );
}

export async function deleteCampaign(
  userId: string,
  id: string
) {
  return prisma.$transaction(
    async (tx) => {

      await tx.messageStep.deleteMany({
        where: {
          campaignId: id
        }
      });

      await tx.campaign.delete({
        where: {
          id,
          userId
        }
      });

      await tx.activity.create({
        data: {
          userId,
          type: "CAMPAIGN_CREATED",
          message: `Deleted campaign`
        }
      });

      return {
        success: true
      };
    }
  );
}