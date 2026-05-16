import { env } from "../config/env.js";
import { asyncHandler } from "../utils/async-handler.js";
import { verifyMetaSignature } from "../utils/crypto.js";
import { processInstagramComment } from "../services/automation.service.js";

function getNestedString(value: Record<string, unknown>, key: string) {
  const nested = value.from;
  if (!nested || typeof nested !== "object") return undefined;
  const result = (nested as Record<string, unknown>)[key];
  return typeof result === "string" ? result : undefined;
}

export const verify = asyncHandler(async (req, res) => {
  if (req.query["hub.mode"] === "subscribe" && req.query["hub.verify_token"] === env.META_WEBHOOK_VERIFY_TOKEN) {
    res.status(200).send(String(req.query["hub.challenge"] ?? ""));
    return;
  }
  res.status(403).send("Verification failed");
});

export const receive = asyncHandler(async (req, res) => {
  if (!verifyMetaSignature(req.rawBody ?? Buffer.from(""), req.header("x-hub-signature-256"))) {
    res.status(401).json({ error: "Invalid Meta signature" });
    return;
  }

  res.status(200).json({ received: true });

  const body = req.body as {
    object?: string;
    entry?: Array<{ id: string; changes?: Array<{ field: string; value: Record<string, unknown> }> }>;
  };

  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      if (!["comments", "mentions"].includes(change.field)) continue;
      const value = change.value;
      const commentId = String(value.comment_id ?? value.id ?? "");
      const text = String(value.text ?? value.message ?? "");
      const username = String(value.username ?? getNestedString(value, "username") ?? "instagram_user");
      if (!commentId || !text) continue;
      await processInstagramComment({
        instagramUserId: entry.id,
        commentId,
        mediaId: value.media_id ? String(value.media_id) : undefined,
        text,
        username,
        commenterId: getNestedString(value, "id")
      });
    }
  }
});