import { env } from "../config/env.js";
import { prisma } from "../config/prisma.js";

import { asyncHandler } from "../utils/async-handler.js";

import {
  buildMetaOAuthUrl,
  completeOAuth,
  fetchInstagramMedia
} from "../services/meta.service.js";

export const connect = asyncHandler(async (req, res) => {
  res.json({
    url: buildMetaOAuthUrl(req.user!.id)
  });
});

export const callback = asyncHandler(async (req, res) => {
  const code = String(req.query.code ?? "");
  const userId = String(req.query.state ?? "");

  if (!code || !userId) {
    throw new Error("Missing OAuth code or state");
  }

  await completeOAuth(userId, code);

  res.redirect(
    `${env.WEB_APP_URL}/dashboard/settings?connected=instagram`
  );
});

export const accounts = asyncHandler(async (req, res) => {
  const items = await prisma.instagramAccount.findMany({
    where: {
      userId: req.user!.id
    },

    select: {
      id: true,
      username: true,
      instagramUserId: true,
      connectedAt: true,
      tokenExpiresAt: true
    }
  });

  res.json(items);
});

/**
 * Fetch Instagram reels/posts
 */
export const media = asyncHandler(async (req, res) => {
  const accountId = String(req.params.accountId);

  const account = await prisma.instagramAccount.findFirst({
    where: {
      id: accountId,
      userId: req.user!.id
    }
  });

  if (!account) {
    return res.status(404).json({
      error: "Instagram account not found"
    });
  }

  const mediaItems = await fetchInstagramMedia(account.id);

  res.json(mediaItems);
});

/**
 * Sync reels/posts into database
 */
export const syncMedia = asyncHandler(async (req, res) => {
  const accountId = String(req.params.accountId);

  const account = await prisma.instagramAccount.findFirst({
    where: {
      id: accountId,
      userId: req.user!.id
    }
  });

  if (!account) {
    return res.status(404).json({
      error: "Instagram account not found"
    });
  }

  const mediaItems = await fetchInstagramMedia(account.id);

  for (const item of mediaItems) {
    await prisma.instagramMedia.upsert({
      where: {
        instagramAccountId_mediaId: {
          instagramAccountId: account.id,
          mediaId: item.id
        }
      },

      update: {
        caption: item.caption ?? null,
        mediaType: item.media_type,
        mediaUrl: item.media_url ?? null,
        thumbnailUrl: item.thumbnail_url ?? null,
        permalink: item.permalink ?? null
      },

      create: {
        instagramAccountId: account.id,

        mediaId: item.id,

        caption: item.caption ?? null,

        mediaType: item.media_type,

        mediaUrl: item.media_url ?? null,

        thumbnailUrl: item.thumbnail_url ?? null,

        permalink: item.permalink ?? null
      }
    });
  }

  res.json({
    success: true,
    count: mediaItems.length
  });
});