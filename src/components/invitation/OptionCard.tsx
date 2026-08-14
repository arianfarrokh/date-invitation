interface OptionCardProps {
  emoji?: string;
  label: string;
  selected?: boolean;
  onClick: () => void;
  size?: "default" | "large";
}

export function OptionCard({
  emoji,
  label,
  selected = false,
  onClick,
  size = "default",
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex w-full items-center gap-3 rounded-2xl border-2 px-4 text-right transition-all duration-200 active:scale-[0.98]",
        size === "large" ? "py-5 text-lg font-semibold" : "py-4 text-base font-medium",
        selected
          ? "border-rose-400 bg-gradient-to-l from-rose-50 to-pink-50 shadow-md shadow-rose-100"
          : "border-white/80 bg-white/80 hover:border-rose-200 hover:bg-white hover:shadow-sm",
      ].join(" ")}
    >
      {emoji && (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl">
          {emoji}
        </span>
      )}
      <span className="flex-1 text-[#4a2035]">{label}</span>
      {selected && (
        <span className="text-rose-500" aria-hidden>
          ✓
        </span>
      )}
    </button>
  );
}
