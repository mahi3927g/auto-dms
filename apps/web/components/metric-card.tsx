import { Card } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  hint
}: {
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <Card
      className="
        min-h-[150px]

        rounded-3xl

        border
        border-white/10

        bg-[#0d1222]/90

        p-6

        backdrop-blur-2xl

        transition-all
        duration-300

        hover:border-fuchsia-500/20
        hover:bg-white/[0.05]
      "
    >
      <div className="flex h-full flex-col justify-between">
        {/* Label */}
        <div>
          <p
            className="
              text-sm
              font-medium
              tracking-wide
              text-zinc-400
            "
          >
            {label}
          </p>

          <h3
            className="
              mt-4

              text-5xl
              font-black
              leading-none
              text-white
            "
          >
            {value}
          </h3>
        </div>

        {/* Hint */}
        <p
          className="
            mt-6

            text-sm
            leading-6
            text-zinc-500
          "
        >
          {hint}
        </p>
      </div>
    </Card>
  );
}