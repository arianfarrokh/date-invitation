"use client";

import { useState } from "react";
import { TIME_OPTIONS } from "@/src/lib/invitation-config";
import { OptionCard } from "./OptionCard";

interface TimeSelectorProps {
  selectedTime: string | null;
  selectedLabel: string | null;
  onSelect: (time: string, label: string) => void;
}

export function TimeSelector({
  selectedTime,
  selectedLabel,
  onSelect,
}: TimeSelectorProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customValue, setCustomValue] = useState("");

  return (
    <div className="flex flex-col gap-3">
      {TIME_OPTIONS.map((option) => (
        <OptionCard
          key={option.id}
          label={option.label}
          selected={
            option.id === "custom"
              ? showCustom || (selectedTime?.startsWith("custom:") ?? false)
              : selectedTime === option.id
          }
          onClick={() => {
            if (option.id === "custom") {
              setShowCustom(true);
              return;
            }
            setShowCustom(false);
            onSelect(option.id, option.label);
          }}
        />
      ))}

      {showCustom && (
        <div className="rounded-2xl border-2 border-rose-200 bg-white/90 p-4">
          <label className="mb-2 block text-sm font-medium text-[#7c3a5a]">
            ساعت دلخواه
          </label>
          <input
            type="time"
            value={customValue}
            className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-[#4a2035] outline-none focus:border-rose-400"
            onChange={(e) => {
              setCustomValue(e.target.value);
              if (e.target.value) {
                const [h, m] = e.target.value.split(":");
                const hour = parseInt(h, 10);
                const label =
                  hour >= 12
                    ? `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 19 ? "شب" : "بعدازظهر"}`
                    : `${hour}:${m}`;
                onSelect(`custom:${e.target.value}`, label);
              }
            }}
          />
        </div>
      )}

      {selectedLabel && (
        <p className="text-center text-sm text-rose-500">
          انتخاب شده: {selectedLabel}
        </p>
      )}
    </div>
  );
}
