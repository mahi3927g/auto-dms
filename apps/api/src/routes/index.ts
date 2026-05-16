import { Router } from "express";

import { authLimiter } from "../middleware/security.js";

import { requireAuth } from "../middleware/auth.js";

import * as auth from "../controllers/auth.controller.js";

import * as campaigns from "../controllers/campaign.controller.js";

import * as meta from "../controllers/meta.controller.js";

import * as webhooks from "../controllers/webhook.controller.js";

import * as dashboard from "../controllers/dashboard.controller.js";

export const router = Router();

/**
 * Health
 */
router.get("/health", (_req, res) => {
  res.json({
    ok: true
  });
});

/**
 * Auth
 */
router.post(
  "/auth/register",
  authLimiter,
  auth.register
);

router.post(
  "/auth/login",
  authLimiter,
  auth.login
);

router.get(
  "/auth/me",
  requireAuth,
  auth.me
);

/**
 * Instagram OAuth
 */
router.get(
  "/meta/connect",
  requireAuth,
  meta.connect
);

router.get(
  "/meta/callback",
  meta.callback
);

router.get(
  "/meta/accounts",
  requireAuth,
  meta.accounts
);

/**
 * Instagram Media
 * Fetch reels/posts
 */
router.get(
  "/meta/accounts/:accountId/media",
  requireAuth,
  meta.media
);

/**
 * Sync reels/posts into DB
 */
router.post(
  "/meta/accounts/:accountId/media/sync",
  requireAuth,
  meta.syncMedia
);

/**
 * Meta Webhooks
 */
router.get(
  "/webhooks/meta",
  webhooks.verify
);

router.post(
  "/webhooks/meta",
  webhooks.receive
);

/**
 * Dashboard
 */
router.get(
  "/dashboard/overview",
  requireAuth,
  dashboard.overview
);

router.get(
  "/leads",
  requireAuth,
  dashboard.leads
);

router.get(
  "/leads/export",
  requireAuth,
  dashboard.exportLeads
);

/**
 * Campaigns
 */
router.get(
  "/campaigns",
  requireAuth,
  campaigns.list
);

router.post(
  "/campaigns",
  requireAuth,
  campaigns.create
);

router.patch(
  "/campaigns/:id",
  requireAuth,
  campaigns.update
);

router.delete(
  "/campaigns/:id",
  requireAuth,
  campaigns.remove
);