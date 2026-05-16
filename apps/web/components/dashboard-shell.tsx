"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  BarChart3,
  Bot,
  LogOut,
  Settings,
  Sparkles,
  Users
} from "lucide-react";

import { clearToken } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  {
    href: "/dashboard",
    label: "Analytics",
    icon: BarChart3
  },

  {
    href: "/dashboard/campaigns",
    label: "Campaigns",
    icon: Bot
  },

  {
    href: "/dashboard/workflows",
    label: "Workflows",
    icon: Sparkles
  },

  {
    href: "/dashboard/leads",
    label: "Leads",
    icon: Users
  },

  {
    href: "/dashboard/settings",
    label: "Settings",
    icon: Settings
  }
];

export function DashboardShell({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#050816] text-white lg:grid lg:grid-cols-[270px_1fr]">
      {/* Sidebar */}
      <aside
        className="
          relative
          border-b
          border-white/10
          bg-white/[0.03]
          backdrop-blur-2xl
          lg:min-h-screen
          lg:border-b-0
          lg:border-r
        "
      >
        {/* Glow */}
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl" />

        <div className="relative z-10 flex h-full flex-col p-5">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex items-center gap-3"
            >
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-fuchsia-500
                  to-cyan-500
                  shadow-lg
                  shadow-fuchsia-500/30
                "
              >
                <Sparkles size={18} />
              </div>

              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  InstaDM
                </h2>

                <p className="text-xs text-zinc-400">
                  Automation Platform
                </p>
              </div>
            </Link>

            {/* Mobile Logout */}
            <Button
              variant="ghost"
              size="icon"
              className="
                border
                border-white/10
                bg-white/5
                text-zinc-300
                hover:bg-white/10
                lg:hidden
              "
              onClick={() => {
                clearToken();
                router.push("/auth/login");
              }}
            >
              <LogOut size={16} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="mt-10 flex gap-3 overflow-x-auto lg:grid">
            {nav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    `
                      group
                      relative
                      flex
                      min-w-fit
                      items-center
                      gap-4
                      overflow-hidden
                      rounded-2xl
                      border
                      border-transparent
                      px-4
                      py-3
                      text-sm
                      font-medium
                      text-zinc-400
                      transition-all
                      duration-300
                      hover:border-white/10
                      hover:bg-white/[0.05]
                      hover:text-white
                    `,
                    active &&
                      `
                        border-fuchsia-500/20
                        bg-gradient-to-r
                        from-fuchsia-500/20
                        to-cyan-500/10
                        text-white
                        shadow-lg
                        shadow-fuchsia-500/10
                      `
                  )}
                >
                  {/* Active Glow */}
                  {active && (
                    <div className="absolute inset-y-0 left-0 w-1 rounded-r-full bg-gradient-to-b from-fuchsia-500 to-cyan-500" />
                  )}

                  <div
                    className={cn(
                      `
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-white/[0.04]
                        transition-all
                        duration-300
                      `,
                      active &&
                        `
                          bg-gradient-to-br
                          from-fuchsia-500/20
                          to-cyan-500/20
                          text-fuchsia-300
                        `
                    )}
                  >
                    <item.icon size={18} />
                  </div>

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom Section */}
          <div className="mt-auto hidden lg:block">
            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.04]
                p-5
                backdrop-blur-xl
              "
            >
              <div
                className="
                  mb-3
                  inline-flex
                  rounded-full
                  border
                  border-emerald-500/20
                  bg-emerald-500/10
                  px-3
                  py-1
                  text-xs
                  text-emerald-400
                "
              >
                System Active
              </div>

              <h3 className="text-sm font-semibold text-white">
                Automation Engine Running
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Instagram comment triggers and DM workflows are active.
              </p>

              <Button
                className="
                  mt-5
                  w-full
                  rounded-xl
                  bg-gradient-to-r
                  from-fuchsia-500
                  to-cyan-500
                  text-white
                  shadow-lg
                  shadow-fuchsia-500/20
                  hover:opacity-90
                "
                onClick={() => {
                  clearToken();
                  router.push("/auth/login");
                }}
              >
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className="
          relative
          overflow-x-hidden
          px-5
          py-6
          lg:px-8
          lg:py-8
        "
      >
        {/* Background Glow */}
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}