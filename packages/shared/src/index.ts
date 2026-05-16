import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(160).transform((value) => value.toLowerCase()),
  password: z.string().min(10).max(128)
});

export const loginSchema = z.object({
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: z.string().min(1)
});

export const campaignSchema = z.object({
  name: z.string().min(2).max(100),
  instagramAccountId: z.string().min(1),
  status: z.enum(["ACTIVE", "PAUSED", "ARCHIVED"]).default("PAUSED"),
  triggerAnyComment: z.boolean().default(false),
  keywords: z.array(z.string().trim().min(1).max(40)).max(30).default([]),
  targetMediaIds: z.array(z.string().trim().min(1).max(80)).max(100).default([]),
  cooldownSeconds: z.number().int().min(0).max(86400).default(300),
  aiEnabled: z.boolean().default(false),
  spamProtection: z.boolean().default(true),
  messageSteps: z.array(
    z.object({
      order: z.number().int().min(1).max(10),
      delaySeconds: z.number().int().min(0).max(604800).default(0),
      body: z.string().min(1).max(950),
      includeLink: z.boolean().default(false)
    })
  ).min(1).max(10)
});

export const campaignPatchSchema = campaignSchema.partial().extend({
  messageSteps: campaignSchema.shape.messageSteps.optional()
});

export const leadQuerySchema = z.object({
  search: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  cursor: z.string().optional()
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CampaignInput = z.infer<typeof campaignSchema>;
export type CampaignPatchInput = z.infer<typeof campaignPatchSchema>;
