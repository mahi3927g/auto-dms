import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        `
          relative
          overflow-hidden

          rounded-[32px]

          border
          border-white/10

          bg-[rgba(11,16,32,0.78)]

          text-white

          backdrop-blur-2xl
          supports-[backdrop-filter]:bg-[rgba(11,16,32,0.68)]

          shadow-[0_10px_50px_rgba(0,0,0,0.45)]

          transition-all
          duration-300

          before:pointer-events-none
          before:absolute
          before:inset-0
          before:rounded-[32px]
          before:border
          before:border-white/[0.03]
          before:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_30%)]

          hover:border-fuchsia-500/20
          hover:shadow-fuchsia-500/10
        `,
        className
      )}
      {...props}
    />
  );
}