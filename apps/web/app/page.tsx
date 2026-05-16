import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const features: Array<[string, string, LucideIcon]> = [
    [
      "Keyword Trigger",
      "Automatically detect comments like 'link', 'course', or 'DM'.",
      Zap
    ],
    [
      "Instant Private Reply",
      "Send personalized DMs using dynamic username variables.",
      MessageCircle
    ],
    [
      "Enterprise Security",
      "Webhook verification, encryption, and advanced rate limiting.",
      ShieldCheck
    ]
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      {/* Ambient Glow */}
      <div className="absolute left-[-200px] top-[-200px] h-[450px] w-[450px] rounded-full bg-fuchsia-600/20 blur-3xl" />

      <div className="absolute bottom-[-220px] right-[-220px] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] [background-image:url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Navbar */}
      <nav className="relative z-20 mx-auto flex max-w-[1600px] items-center justify-between px-8 py-6 lg:px-10">
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-fuchsia-500
              via-pink-500
              to-cyan-500
              shadow-xl
              shadow-fuchsia-500/30
            "
          >
            <Sparkles size={22} />
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              InstaDM Automator
            </h2>

            <p className="text-sm text-zinc-400">
              Instagram Growth Platform
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            asChild
            variant="secondary"
            className="
              hidden
              sm:inline-flex

              h-12

              border-white/10
              bg-white/[0.04]
              px-6
              text-base
              text-white

              hover:bg-white/[0.08]
            "
          >
            <Link href="/auth/login">
              Login
            </Link>
          </Button>

          <Button
            asChild
            className="
              h-12

              bg-gradient-to-r
              from-fuchsia-500
              to-cyan-500

              px-6

              text-base
              text-white

              shadow-lg
              shadow-fuchsia-500/25

              hover:scale-[1.02]
            "
          >
            <Link href="/auth/register">
              Start Free
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="
          relative
          z-10
          mx-auto
          grid
          min-h-[88vh]
          max-w-[1600px]
          items-center

          gap-16
          px-8
          py-12

          lg:grid-cols-2
          lg:gap-20

          xl:grid-cols-[1fr_0.95fr]
        "
      >
        {/* LEFT */}
        <div className="max-w-3xl xl:max-w-4xl">
          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              border
              border-fuchsia-500/20

              bg-fuchsia-500/10

              px-5
              py-2.5

              text-base
              font-medium
              text-fuchsia-300

              backdrop-blur-xl
            "
          >
            <Sparkles size={16} />
            AI Powered Instagram Automation
          </div>

          {/* Heading */}
          <h1
            className="
              mt-10

              text-5xl
              font-black
              leading-[0.92]
              tracking-tight

              sm:text-6xl
              lg:text-7xl
              xl:text-8xl
            "
          >
            Turn Instagram{" "}

            <span
              className="
                bg-gradient-to-r
                from-fuchsia-400
                via-pink-400
                to-cyan-400

                bg-clip-text
                text-transparent
              "
            >
              comments
            </span>{" "}

            into automated DM funnels.
          </h1>

          {/* Description */}
          <p
            className="
              mt-8

              max-w-3xl

              text-lg
              leading-9
              text-zinc-400

              lg:text-xl
            "
          >
            Capture leads, auto-send private replies, manage
            campaigns, and track engagement analytics without
            paying expensive ManyChat subscription fees.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap gap-5">
            <Button
              asChild
              className="
                h-16
                rounded-2xl

                bg-gradient-to-r
                from-fuchsia-500
                via-pink-500
                to-cyan-500

                px-10

                text-lg
                font-semibold

                shadow-2xl
                shadow-fuchsia-500/30

                hover:scale-[1.02]
              "
            >
              <Link href="/auth/register">
                Create Workspace
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
              className="
                h-16
                rounded-2xl

                border-white/10
                bg-white/[0.05]

                px-10

                text-lg
                text-white

                backdrop-blur-xl

                hover:bg-white/[0.08]
              "
            >
              <Link href="/auth/login">
                Sign In
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap gap-14">
            <div>
              <h3 className="text-5xl font-black text-white">
                99.9%
              </h3>

              <p className="mt-3 text-base text-zinc-500">
                Delivery Reliability
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-black text-white">
                24/7
              </h3>

              <p className="mt-3 text-base text-zinc-500">
                Automated Replies
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-black text-white">
                10x
              </h3>

              <p className="mt-3 text-base text-zinc-500">
                Faster Lead Capture
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-[680px]">
          <div
            className="
              absolute
              inset-0

              rounded-[40px]

              bg-gradient-to-br
              from-fuchsia-500/20
              to-cyan-500/20

              blur-3xl
            "
          />

          <Card
            className="
              relative
              overflow-hidden

              rounded-[36px]

              border
              border-white/10

              bg-[#0d1222]/90

              p-8
              lg:p-10

              backdrop-blur-2xl

              shadow-2xl
              shadow-black/40
            "
          >
            {/* Header */}
            <div className="mb-10 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-bold text-white">
                  Automation Engine
                </h3>

                <p className="mt-2 text-base text-zinc-400">
                  Real-time engagement workflows
                </p>
              </div>

              <div
                className="
                  rounded-full
                  border
                  border-emerald-500/20
                  bg-emerald-500/10
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-emerald-400
                "
              >
                Live
              </div>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map(([title, body, Icon]) => (
                <div
                  key={title}
                  className="
                    group
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-6
                    transition-all
                    duration-300
                    hover:border-fuchsia-500/30
                    hover:bg-white/[0.06]
                  "
                >
                  <div className="flex items-start gap-5">
                    <div
                      className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-gradient-to-br
                        from-fuchsia-500/20
                        to-cyan-500/20
                        text-fuchsia-300
                      "
                    >
                      <Icon size={24} />
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white">
                        {title}
                      </h4>

                      <p className="mt-3 text-base leading-8 text-zinc-400">
                        {body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom */}
            <div
              className="
                mt-8
                rounded-3xl
                border
                border-white/10
                bg-black/20
                p-7
              "
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base text-zinc-400">
                    Latest Trigger
                  </p>

                  <h4 className="mt-2 text-lg font-medium text-white">
                    “send link” detected on Reel
                  </h4>
                </div>

                <div
                  className="
                    whitespace-nowrap
                    rounded-full
                    bg-emerald-500/10
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-emerald-400
                  "
                >
                  Delivered
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}