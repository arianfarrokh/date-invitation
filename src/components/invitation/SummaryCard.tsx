import type { InvitationData } from "@/src/types/invitation";

interface SummaryCardProps {
  data: InvitationData;
}

export function SummaryCard({ data }: SummaryCardProps) {
  const rows = [
    { emoji: "📍", label: "محل", value: data.locationLabel },
    { emoji: "📅", label: "تاریخ", value: data.dateLabel },
    { emoji: "⏰", label: "ساعت", value: data.timeLabel },
    {
      emoji: data.activityLabel?.includes("کافه")
        ? "☕"
        : data.activityLabel?.includes("رستوران")
          ? "🍕"
          : "✨",
      label: "انتخاب",
      value: [data.activityLabel, data.preferenceLabel].filter(Boolean).join(" — "),
    },
  ];

  return (
    <div className="rounded-2xl border-2 border-rose-100 bg-gradient-to-b from-white/90 to-rose-50/50 p-5">
      <div className="flex flex-col gap-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start gap-3 rounded-xl bg-white/70 px-4 py-3"
          >
            <span className="text-xl" aria-hidden>
              {row.emoji}
            </span>
            <div className="flex-1">
              <p className="text-xs font-medium text-[#9d4b6a]/70">{row.label}</p>
              <p className="mt-0.5 text-base font-semibold text-[#4a2035]">
                {row.value ?? "—"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
