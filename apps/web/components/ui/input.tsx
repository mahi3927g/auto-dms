import * as React from "react";
import { cn } from "@/lib/utils";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-10 w-full rounded-md border border-zinc-200 bg-white/80 px-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-teal-400 dark:border-white/10 dark:bg-white/10",
        props.className
      )}
    />
  );
}
