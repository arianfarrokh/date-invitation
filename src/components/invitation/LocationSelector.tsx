"use client";

import { useState } from "react";
import { LOCATION_SUGGESTIONS } from "@/src/lib/invitation-config";
import { OptionCard } from "./OptionCard";

interface LocationSelectorProps {
  selectedLocation: string | null;
  selectedLabel: string | null;
  onSelect: (location: string, label: string) => void;
}

export function LocationSelector({
  selectedLocation,
  selectedLabel,
  onSelect,
}: LocationSelectorProps) {
  const [showCustom, setShowCustom] = useState(false);
  const [customText, setCustomText] = useState("");

  return (
    <div className="flex flex-col gap-3">
      {LOCATION_SUGGESTIONS.map((option) => (
        <OptionCard
          key={option.id}
          emoji="📍"
          label={option.label}
          selected={
            option.id === "custom"
              ? showCustom || selectedLocation?.startsWith("custom:") === true
              : selectedLocation === option.id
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
            محل دلخواه
          </label>
          <input
            type="text"
            value={customText}
            placeholder="مثلاً: کافه کتاب شهر"
            className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-[#4a2035] placeholder:text-[#9d4b6a]/40 outline-none focus:border-rose-400"
            onChange={(e) => {
              setCustomText(e.target.value);
              if (e.target.value.trim()) {
                onSelect(`custom:${e.target.value}`, e.target.value.trim());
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
