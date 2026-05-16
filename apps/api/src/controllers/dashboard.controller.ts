import { prisma } from "../config/prisma.js";
import { asyncHandler } from "../utils/async-handler.js";
import { toCsv } from "../utils/csv.js";

export const overview = asyncHandler(async (req, res) => {
  const userId = req.user!.id;
  const [comments, sent, failed, leads, recentActivities] = await Promise.all([
    prisma.activity.count({ where: { userId, type: "COMMENT_RECEIVED" } }),
    prisma.delivery.count({ where: { campaign: { userId }, status: "SENT" } }),
    prisma.delivery.count({ where: { campaign: { userId }, status: "FAILED" } }),
    prisma.lead.count({ where: { userId } }),
    prisma.activity.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 12 })
  ]);
  res.json({
    metrics: {
      totalComments: comments,
      dmsSent: sent,
      failedDeliveries: failed,
      leads,
      conversionRate: comments ? Math.round((leads / comments) * 1000) / 10 : 0
    },
    recentActivities
  });
});

export const leads = asyncHandler(async (req, res) => {
  const search = String(req.query.search ?? "");
  const items = await prisma.lead.findMany({
    where: {
      userId: req.user!.id,
      username: search ? { contains: search, mode: "insensitive" } : undefined
    },
    orderBy: { updatedAt: "desc" },
    take: 100
  });
  res.json(items);
});

export const exportLeads = asyncHandler(async (req, res) => {
  const rows = await prisma.lead.findMany({ where: { userId: req.user!.id }, orderBy: { createdAt: "desc" } });
  res.header("Content-Type", "text/csv");
  res.header("Content-Disposition", "attachment; filename=leads.csv");
  res.send(toCsv(rows.map((lead) => ({
    username: lead.username,
    instagramUserId: lead.instagramUserId,
    firstComment: lead.firstComment,
    sourceMediaId: lead.sourceMediaId,
    createdAt: lead.createdAt.toISOString()
  }))));
});
