import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        `
          inline-flex
          items-center
          justify-center
          gap-2

          rounded-2xl

          font-medium
          tracking-tight

          transition-all
          duration-300

          focus:outline-none
          focus:ring-2
          focus:ring-fuchsia-500/40

          disabled:pointer-events-none
          disabled:opacity-50

          active:scale-[0.98]
        `,

        /* SIZE VARIANTS */
        size === "sm" &&
          `
            h-9
            px-4
            text-sm
          `,

        size === "md" &&
          `
            h-11
            px-5
            text-sm
          `,

        size === "lg" &&
          `
            h-14
            px-8
            text-base
          `,
        
        size === "icon" &&
          `
            h-11
            w-11
            p-0
          `,

        /* PRIMARY */
        variant === "primary" &&
          `
            bg-gradient-to-r
            from-fuchsia-500
            to-cyan-500

            text-white

            shadow-lg
            shadow-fuchsia-500/25

            hover:-translate-y-[1px]
            hover:shadow-xl
            hover:shadow-fuchsia-500/35

            border
            border-white/10
          `,

        /* SECONDARY */
        variant === "secondary" &&
          `
            border
            border-white/10

            bg-white/[0.05]

            text-white

            backdrop-blur-xl

            hover:bg-white/[0.08]
            hover:border-white/20

            hover:-translate-y-[1px]
          `,

        /* GHOST */
        variant === "ghost" &&
          `
            text-zinc-300

            hover:bg-white/[0.06]
            hover:text-white
          `,

        className
      )}
      {...props}
    />
  );
}