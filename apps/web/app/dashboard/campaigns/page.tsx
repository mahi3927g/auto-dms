"use client";

import { FormEvent, useEffect, useState } from "react";

import { motion } from "framer-motion";

import {
  Bot,
  ChevronRight,
  ImageIcon,
  MessageCircle,
  Plus,
  Power,
  Sparkles,
  Trash2,
  Wand2,
  CheckCircle2
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { api } from "@/lib/api";

type Account = {
  id: string;
  username: string;
};

type Media = {
  id: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  mediaType: string;
  caption?: string;
};

type Campaign = {
  id: string;

  name: string;

  status: "ACTIVE" | "PAUSED" | "ARCHIVED";

  keywords: string[];

  triggerAnyComment: boolean;

  messageSteps: Array<{
    id: string;

    body: string;

    delaySeconds: number;

    order: number;
  }>;
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] =
    useState<Campaign[]>([]);

  const [accounts, setAccounts] =
    useState<Account[]>([]);

  const [media, setMedia] =
    useState<Media[]>([]);

  const [selectedMedia, setSelectedMedia] =
    useState<string[]>([]);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function load() {
    try {
      const [
        campaignData,
        accountData
      ] = await Promise.all([
        api<Campaign[]>("/campaigns"),

        api<Account[]>("/meta/accounts")
      ]);

      setCampaigns(campaignData);

      setAccounts(accountData);

      if (accountData[0]) {
        try {
          const mediaData =
            await api<Media[]>(
              `/meta/accounts/${accountData[0].id}/media`
            );

          setMedia(mediaData);
        } catch {
          setMedia([]);
        }
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load campaigns"
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function create(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formElement =
      event.currentTarget;

    const form = new FormData(
      formElement
    );

    const account = accounts[0];

    if (!account) {
      setError(
        "Connect Instagram before creating campaigns"
      );

      return;
    }

    try {
      setLoading(true);

      setError("");

      await api("/campaigns", {
        method: "POST",

        body: JSON.stringify({
          name: form.get("name"),

          instagramAccountId:
            account.id,

          status: "ACTIVE",

          triggerAnyComment: false,

          keywords: String(
            form.get("keywords")
          )
            .split(",")

            .map((item) =>
              item.trim()
            )

            .filter(Boolean),

          targetMediaIds:
            selectedMedia,

          cooldownSeconds: 300,

          aiEnabled: false,

          spamProtection: true,

          publicReplyEnabled: true,

          publicReplyMessage:
            "Sent you a DM ✨",

          requireFollow: true,

          workflowEnabled: true,

          messageSteps: [
            {
              order: 1,

              delaySeconds: 0,

              body: String(
                form.get("message")
              ),

              includeLink: true
            }
          ]
        })
      });

      formElement.reset();

      setSelectedMedia([]);

      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create campaign"
      );
    } finally {
      setLoading(false);
    }
  }

  async function toggle(
    campaign: Campaign
  ) {
    try {
      await api(
        `/campaigns/${campaign.id}`,
        {
          method: "PATCH",

          body: JSON.stringify({
            status:
              campaign.status ===
              "ACTIVE"
                ? "PAUSED"
                : "ACTIVE"
          })
        }
      );

      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update campaign"
      );
    }
  }

  async function removeCampaign(
    id: string
  ) {
    const confirmDelete =
      window.confirm(
        "Delete this workflow?"
      );

    if (!confirmDelete) return;

    try {
      await api(`/campaigns/${id}`, {
        method: "DELETE"
      });

      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete workflow"
      );
    }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-300">
            <Sparkles size={14} />
            Instagram Automation Builder
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white">
            Campaign Workflows
          </h1>

          <p className="mt-3 text-zinc-400">
            Build automated DM funnels triggered by Instagram comments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-zinc-300 backdrop-blur-xl">
            {campaigns.length} Workflows
          </div>
        </div>
      </div>

      {/* Builder */}
      <Card className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-fuchsia-300">
            <Bot size={22} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Create Automation
            </h2>

            <p className="text-sm text-zinc-400">
              Build your Instagram comment-to-DM workflow.
            </p>
          </div>
        </div>

        <form
          onSubmit={create}
          className="space-y-8"
        >
          {/* Inputs */}
          <div className="grid gap-5 lg:grid-cols-3">
            <Input
              name="name"
              placeholder="Campaign Name"
              required
              className="h-14 rounded-2xl border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-500"
            />

            <Input
              name="keywords"
              placeholder="link, course, dm"
              required
              className="h-14 rounded-2xl border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-500"
            />

            <Input
              name="message"
              placeholder="Hey {username}, check your DM ✨"
              required
              className="h-14 rounded-2xl border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-500"
            />
          </div>

          {/* Reel Selector */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <ImageIcon
                size={18}
                className="text-fuchsia-400"
              />

              <h3 className="font-medium text-white">
                Select Reels / Posts
              </h3>
            </div>

            {media.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
                <p className="text-zinc-400">
                  No Instagram media found.
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  Try uploading reels/posts or reconnect your account.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
                {media.map((item) => {
                  const active =
                    selectedMedia.includes(
                      item.id
                    );

                  return (
                    <motion.button
                      whileHover={{
                        y: -6
                      }}

                      whileTap={{
                        scale: 0.97
                      }}

                      type="button"

                      key={item.id}

                      onClick={() => {
                        setSelectedMedia(
                          (prev) =>
                            active
                              ? prev.filter(
                                  (id) =>
                                    id !== item.id
                                )
                              : [
                                  ...prev,
                                  item.id
                                ]
                        );
                      }}

                      className={`
                        relative
                        overflow-hidden
                        rounded-[28px]
                        border
                        transition-all
                        duration-300

                        ${
                          active
                            ? `
                              scale-[1.06]
                              border-white
                              ring-4
                              ring-fuchsia-500/40
                              shadow-[0_0_40px_rgba(217,70,239,0.45)]
                              z-10
                            `
                            : `
                              border-white/10
                              hover:border-fuchsia-400/50
                            `
                        }
                      `}
                    >
                      <img
                        src={
                          item.thumbnailUrl ||
                          item.mediaUrl ||
                          "/placeholder-post.png"
                        }

                        alt="media"

                        onError={(e) => {
                          (
                            e.currentTarget as HTMLImageElement
                          ).src =
                            "/placeholder-post.png";
                        }}

                        className="
                          aspect-[9/14]
                          w-full
                          object-cover
                          bg-zinc-900
                        "
                      />

                      {active && (
                        <div className="absolute right-3 top-3 z-20">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-fuchsia-600 shadow-lg">
                            <CheckCircle2 size={18} />
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-3 text-left">
                        <p className="line-clamp-2 text-xs text-white">
                          {item.caption ||
                            "Instagram Media"}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Workflow Preview */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Wand2
                size={18}
                className="text-cyan-400"
              />

              <h3 className="font-medium text-white">
                Workflow Preview
              </h3>
            </div>

            <div className="overflow-x-auto">
              <div className="flex min-w-max items-center gap-4">
                {[
                  "Comment Trigger",

                  "Like Comment",

                  "Public Reply",

                  "Send DM",

                  "Follow Check",

                  "Collect Email"
                ].map((step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      whileHover={{
                        scale: 1.04
                      }}
                      className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-5 backdrop-blur-xl"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle
                          size={18}
                          className="text-fuchsia-400"
                        />

                        <span className="whitespace-nowrap text-sm font-medium text-white">
                          {step}
                        </span>
                      </div>
                    </motion.div>

                    {index !== 5 && (
                      <ChevronRight className="text-zinc-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-wrap gap-4">
            <Button
              disabled={loading}
              className="
                h-14
                rounded-2xl
                bg-gradient-to-r
                from-fuchsia-500
                to-cyan-500
                px-8
                text-base
                font-semibold
                hover:scale-[1.02]
                transition-all
              "
            >
              <Plus size={18} />

              {loading
                ? "Creating..."
                : "Create Workflow"}
            </Button>
          </div>

          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}
        </form>
      </Card>

      {/* Campaigns */}
      <div className="grid gap-5">
        {campaigns.map((campaign) => (
          <motion.div
            key={campaign.id}
            whileHover={{
              y: -4
            }}
          >
            <Card
              className="
                rounded-[30px]
                border
                border-white/10
                bg-white/[0.04]
                p-6
                backdrop-blur-2xl
                transition-all
                hover:border-fuchsia-500/20
              "
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-semibold text-white">
                      {campaign.name}
                    </h2>

                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium

                        ${
                          campaign.status ===
                          "ACTIVE"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-zinc-700/30 text-zinc-400"
                        }
                      `}
                    >
                      {campaign.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {campaign.keywords.map(
                      (keyword) => (
                        <span
                          key={keyword}
                          className="
                            rounded-full
                            border
                            border-fuchsia-500/20
                            bg-fuchsia-500/10
                            px-3
                            py-1
                            text-xs
                            text-fuchsia-300
                          "
                        >
                          #{keyword}
                        </span>
                      )
                    )}
                  </div>

                  <p className="mt-4 text-sm text-zinc-400">
                    DM Message:
                  </p>

                  <p className="mt-1 text-sm text-zinc-300">
                    {
                      campaign.messageSteps[0]
                        ?.body
                    }
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"

                    onClick={() =>
                      toggle(campaign)
                    }

                    className="h-12 rounded-2xl"
                  >
                    <Power size={16} />

                    {campaign.status ===
                    "ACTIVE"
                      ? "Pause"
                      : "Activate"}
                  </Button>

                  <Button
                    onClick={() =>
                      removeCampaign(
                        campaign.id
                      )
                    }
                    className="
                      h-12
                      rounded-2xl
                      bg-red-500/10
                      text-red-400
                      hover:bg-red-500/20
                    "
                  >
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}