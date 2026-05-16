import { prisma } from "../config/prisma.js";
import { logger } from "../config/logger.js";
import { sendPrivateReply } from "../services/meta.service.js";

const timers = new Map<string, NodeJS.Timeout>();

export function enqueueDelivery(deliveryId: string, scheduledFor: Date) {
  const delay = Math.max(0, scheduledFor.getTime() - Date.now());
  if (timers.has(deliveryId)) clearTimeout(timers.get(deliveryId));
  timers.set(
    deliveryId,
    setTimeout(() => {
      timers.delete(deliveryId);
      void deliver(deliveryId);
    }, delay)
  );
}

export async function deliver(deliveryId: string) {
  const delivery = await prisma.delivery.findUnique({
    where: { id: deliveryId },
    include: { campaign: true, lead: true }
  });
  if (!delivery || delivery.status !== "QUEUED") return;

  try {
    const response = await sendPrivateReply(delivery.campaign.instagramAccountId, delivery.commentId, delivery.messageBody);
    await prisma.delivery.update({
      where: { id: deliveryId },
      data: { status: "SENT", metaMessageId: response.id, sentAt: new Date() }
    });
    await prisma.activity.create({
      data: { userId: delivery.campaign.userId, type: "DM_SENT", message: `Sent DM to @${delivery.lead.username}` }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Meta delivery error";
    logger.warn({ deliveryId, message }, "DM delivery failed");
    await prisma.delivery.update({
      where: { id: deliveryId },
      data: { status: "FAILED", errorMessage: message }
    });
    await prisma.activity.create({
      data: { userId: delivery.campaign.userId, type: "DM_FAILED", message: `Failed DM to @${delivery.lead.username}: ${message}` }
    });
  }
}

export async function restoreQueuedDeliveries() {
  const queued = await prisma.delivery.findMany({ where: { status: "QUEUED" }, select: { id: true, scheduledFor: true } });
  queued.forEach((delivery) => enqueueDelivery(delivery.id, delivery.scheduledFor));
}
