"use client";

import { useState } from "react";
import { formatPersianShortDate, getNextFriday } from "@/src/lib/invitation-config";
import { OptionCard } from "./OptionCard";

interface DateSelectorProps {
  selectedDate: string | null;
  selectedLabel: string | null;
  onSelect: (date: string, label: string) => void;
}

function toDateValue(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function DateSelector({
  selectedDate,
  selectedLabel,
  onSelect,
}: DateSelectorProps) {
  const [showPicker, setShowPicker] = useState(false);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const friday = getNextFriday();

  const presets = [
    { id: "today", date: toDateValue(today), label: "امروز" },
    { id: "tomorrow", date: toDateValue(tomorrow), label: "فردا" },
    {
      id: "friday",
      date: toDateValue(friday),
      label: `جمعه (${formatPersianShortDate(friday)})`,
    },
    { id: "custom", date: "custom", label: "انتخاب تاریخ" },
  ];

  return (
    <div className="flex flex-col gap-3">
      {presets.map((preset) => (
        <OptionCard
          key={preset.id}
          label={preset.label}
          selected={
            preset.id === "custom"
              ? showPicker || (selectedDate !== null && !presets.slice(0, 3).some((p) => p.date === selectedDate))
              : selectedDate === preset.date
          }
          onClick={() => {
            if (preset.id === "custom") {
              setShowPicker(true);
              return;
            }
            setShowPicker(false);
            onSelect(preset.date, preset.label);
          }}
        />
      ))}

      {showPicker && (
        <div className="rounded-2xl border-2 border-rose-200 bg-white/90 p-4">
          <label className="mb-2 block text-sm font-medium text-[#7c3a5a]">
            تاریخ دلخواه
          </label>
          <input
            type="date"
            className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-[#4a2035] outline-none focus:border-rose-400"
            onChange={(e) => {
              if (!e.target.value) return;
              const parsed = new Date(e.target.value + "T12:00:00");
              onSelect(
                e.target.value,
                formatPersianShortDate(parsed),
              );
            }}
          />
        </div>
      )}

      {selectedLabel && selectedDate && selectedDate !== "custom" && (
        <p className="text-center text-sm text-rose-500">
          انتخاب شده: {selectedLabel}
        </p>
      )}
    </div>
  );
}
