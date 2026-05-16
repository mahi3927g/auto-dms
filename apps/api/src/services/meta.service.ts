import { env } from "../config/env.js";
import { prisma } from "../config/prisma.js";

import {
  decryptSecret,
  encryptSecret
} from "../utils/crypto.js";

const graphBase =
  `https://graph.facebook.com/${env.META_API_VERSION}`;

export function buildMetaOAuthUrl(userId: string) {
  const params = new URLSearchParams({
    client_id: env.META_APP_ID,

    redirect_uri: env.META_REDIRECT_URI,

    state: userId,

    response_type: "code",

    scope: [
  "instagram_basic",
  "instagram_manage_comments",
  "instagram_manage_messages",
  "pages_show_list",
  "pages_read_engagement",
  "pages_manage_metadata",
  "business_management"
].join(",")
  });

  return `https://www.facebook.com/${env.META_API_VERSION}/dialog/oauth?${params.toString()}`;
}

async function graph<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(
    `${graphBase}${path}`,
    init
  );

  const data =
    (await response.json()) as T & {
      error?: {
        message: string;
      };
    };

  if (!response.ok) {
    throw new Error(
      data.error?.message ??
      "Meta API request failed"
    );
  }

  return data;
}

export async function completeOAuth(
  userId: string,
  code: string
) {
  const token = await graph<{
    access_token: string;
    expires_in?: number;
  }>(
    `/oauth/access_token?${new URLSearchParams({
      client_id: env.META_APP_ID,

      client_secret: env.META_APP_SECRET,

      redirect_uri: env.META_REDIRECT_URI,

      code
    })}`
  );

  const pages = await graph<{
    data: Array<{
      id: string;

      access_token: string;

      instagram_business_account?: {
        id: string;
      };
    }>;
  }>(
    `/me/accounts?fields=id,access_token,instagram_business_account&access_token=${token.access_token}`
  );

  const page = pages.data.find(
    (item) => item.instagram_business_account?.id
  );

  if (!page?.instagram_business_account) {
    throw new Error(
      "No Instagram Professional account connected to a Facebook Page"
    );
  }

  const ig = await graph<{
    id: string;
    username: string;
  }>(
    `/${page.instagram_business_account.id}?fields=id,username&access_token=${page.access_token}`
  );

  const expiresAt = token.expires_in
    ? new Date(
        Date.now() + token.expires_in * 1000
      )
    : null;

  const account =
    await prisma.instagramAccount.upsert({
      where: {
        userId_instagramUserId: {
          userId,
          instagramUserId: ig.id
        }
      },

      create: {
        userId,

        instagramUserId: ig.id,

        username: ig.username,

        pageId: page.id,

        encryptedAccessToken:
          encryptSecret(page.access_token),

        tokenExpiresAt: expiresAt,

        permissions: []
      },

      update: {
        username: ig.username,

        pageId: page.id,

        encryptedAccessToken:
          encryptSecret(page.access_token),

        tokenExpiresAt: expiresAt
      }
    });

  await prisma.activity.create({
    data: {
      userId,

      type: "INSTAGRAM_CONNECTED",

      message: `Connected @${ig.username}`
    }
  });

  return account;
}

/**
 * Fetch Instagram reels/posts
 */
export async function fetchInstagramMedia(
  instagramAccountId: string
) {
  const account =
    await prisma.instagramAccount.findUniqueOrThrow({
      where: {
        id: instagramAccountId
      }
    });

  const accessToken = decryptSecret(
    account.encryptedAccessToken
  );

  const response = await graph<{
    data: Array<{
      id: string;

      caption?: string;

      media_type: string;

      media_url?: string;

      thumbnail_url?: string;

      permalink?: string;
    }>;
  }>(
    `/${account.instagramUserId}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&access_token=${accessToken}`
  );

  return response.data;
}

/**
 * Send DM
 */
export async function sendPrivateReply(
  instagramAccountId: string,
  commentId: string,
  text: string
) {
  const account =
    await prisma.instagramAccount.findUniqueOrThrow({
      where: {
        id: instagramAccountId
      }
    });

  const accessToken = decryptSecret(
    account.encryptedAccessToken
  );

  return graph<{ id?: string }>(
    `/${commentId}/private_replies`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: text,

        access_token: accessToken
      })
    }
  );
}

/**
 * Public comment reply
 */
export async function sendPublicReply(
  instagramAccountId: string,
  commentId: string,
  text: string
) {
  const account =
    await prisma.instagramAccount.findUniqueOrThrow({
      where: {
        id: instagramAccountId
      }
    });

  const accessToken = decryptSecret(
    account.encryptedAccessToken
  );

  return graph(
    `/${commentId}/replies`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: text,

        access_token: accessToken
      })
    }
  );
}

/**
 * Like comment
 */
export async function likeComment(
  instagramAccountId: string,
  commentId: string
) {
  const account =
    await prisma.instagramAccount.findUniqueOrThrow({
      where: {
        id: instagramAccountId
      }
    });

  const accessToken = decryptSecret(
    account.encryptedAccessToken
  );

  return graph(
    `/${commentId}/likes`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        access_token: accessToken
      })
    }
  );
}

/**
 * Check if user follows account
 * (limited by Meta API availability)
 */
export async function checkIfFollower(
  instagramAccountId: string,
  username: string
) {
  const account =
    await prisma.instagramAccount.findUniqueOrThrow({
      where: {
        id: instagramAccountId
      }
    });

  const accessToken = decryptSecret(
    account.encryptedAccessToken
  );

  try {
    const result = await graph<any>(
      `/${account.instagramUserId}?fields=followers_count&access_token=${accessToken}`
    );

    return Boolean(result);
  } catch {
    return false;
  }
}