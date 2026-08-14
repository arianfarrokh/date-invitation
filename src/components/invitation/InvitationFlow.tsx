"use client";

import { useCallback, useState } from "react";
import {
  ACTIVITIES,
  ACTIVITY_PREFERENCES,
} from "@/src/lib/invitation-config";
import type { ActivityId, InvitationData, Step } from "@/src/types/invitation";
import { DateSelector } from "./DateSelector";
import { LocationSelector } from "./LocationSelector";
import { OptionCard } from "./OptionCard";
import { ProgressIndicator } from "./ProgressIndicator";
import { QuestionStep } from "./QuestionStep";
import { RunawayNoButton } from "./RunawayNoButton";
import { SummaryCard } from "./SummaryCard";
import { TimeSelector } from "./TimeSelector";

const INITIAL_DATA: InvitationData = {
  accepted: false,
  activity: null,
  activityLabel: null,
  preference: null,
  preferenceLabel: null,
  date: null,
  dateLabel: null,
  time: null,
  timeLabel: null,
  location: null,
  locationLabel: null,
};

function ContinueButton({
  onClick,
  disabled,
  label = "ادامه",
}: {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-2 w-full rounded-2xl bg-gradient-to-l from-rose-500 to-pink-400 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-rose-200 transition hover:from-rose-600 hover:to-pink-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {label}
    </button>
  );
}

export function InvitationFlow() {
  const [step, setStep] = useState<Step>("invitation");
  const [data, setData] = useState<InvitationData>(INITIAL_DATA);
  const [animKey, setAnimKey] = useState(0);

  const goTo = useCallback((next: Step) => {
    setStep(next);
    setAnimKey((k) => k + 1);
  }, []);

  const update = useCallback((patch: Partial<InvitationData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  const showProgress = !["invitation", "rejection", "confirmed"].includes(step);

  return (
    <main className="relative z-10 w-full max-w-md">
      {showProgress && <ProgressIndicator currentStep={step} />}

      <div
        key={animKey}
        className="step-enter rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_20px_60px_rgba(219,39,119,0.12)] backdrop-blur-md sm:p-8"
      >
        {step === "invitation" && (
          <QuestionStep title="میای باهم بریم بیرون؟ 🥹❤️">
            <div className="flex flex-col gap-3">
              <OptionCard
                emoji="😍"
                label="آره بریم 😍"
                size="large"
                onClick={() => {
                  update({ accepted: true });
                  goTo("activity");
                }}
              />
              <RunawayNoButton />
            </div>
          </QuestionStep>
        )}

        {step === "rejection" && (
          <QuestionStep title="مطمئنی؟ 🥺 یه فرصت دیگه بهش فکر کن...">
            <p className="text-center text-base leading-8 text-[#7c3a5a]">
              شاید یه قرار کوچولو بتونه روزت رو قشنگ‌تر کنه...
            </p>
            <div className="flex flex-col gap-3">
              <OptionCard
                emoji="🥰"
                label="باشه، بریم!"
                size="large"
                onClick={() => {
                  update({ accepted: true });
                  goTo("activity");
                }}
              />
              <OptionCard
                emoji="😅"
                label="برگرد عقب"
                onClick={() => goTo("invitation")}
              />
            </div>
          </QuestionStep>
        )}

        {step === "activity" && (
          <QuestionStep title="خب، کجا بریم؟ 👀">
            <div className="grid grid-cols-1 gap-3">
              {ACTIVITIES.map((activity) => (
                <OptionCard
                  key={activity.id}
                  emoji={activity.emoji}
                  label={activity.label}
                  selected={data.activity === activity.id}
                  onClick={() => {
                    update({
                      activity: activity.id,
                      activityLabel: `${activity.emoji} ${activity.label}`,
                      preference: null,
                      preferenceLabel: null,
                    });
                  }}
                />
              ))}
            </div>
            <ContinueButton
              disabled={!data.activity}
              onClick={() => goTo("preference")}
            />
          </QuestionStep>
        )}

        {step === "preference" && data.activity && (
          <QuestionStep
            title={ACTIVITY_PREFERENCES[data.activity as ActivityId].question}
          >
            <div className="flex flex-col gap-3">
              {ACTIVITY_PREFERENCES[data.activity as ActivityId].options.map(
                (option) => (
                  <OptionCard
                    key={option.id}
                    emoji={option.emoji}
                    label={option.label}
                    selected={data.preference === option.id}
                    onClick={() => {
                      update({
                        preference: option.id,
                        preferenceLabel: `${option.emoji} ${option.label}`,
                      });
                    }}
                  />
                ),
              )}
            </div>
            <ContinueButton
              disabled={!data.preference}
              onClick={() => goTo("date")}
            />
          </QuestionStep>
        )}

        {step === "date" && (
          <QuestionStep title="حالا کی بریم؟ 📅">
            <DateSelector
              selectedDate={data.date}
              selectedLabel={data.dateLabel}
              onSelect={(date, label) => update({ date, dateLabel: label })}
            />
            <ContinueButton
              disabled={!data.date}
              onClick={() => goTo("time")}
            />
          </QuestionStep>
        )}

        {step === "time" && (
          <QuestionStep title="چه ساعتی خوبه؟ ⏰">
            <TimeSelector
              selectedTime={data.time}
              selectedLabel={data.timeLabel}
              onSelect={(time, label) => update({ time, timeLabel: label })}
            />
            <ContinueButton
              disabled={!data.time}
              onClick={() => goTo("location")}
            />
          </QuestionStep>
        )}

        {step === "location" && (
          <QuestionStep title="کجا همدیگه رو ببینیم؟ 📍">
            <LocationSelector
              selectedLocation={data.location}
              selectedLabel={data.locationLabel}
              onSelect={(location, label) =>
                update({ location, locationLabel: label })
              }
            />
            <ContinueButton
              disabled={!data.location}
              onClick={() => goTo("summary")}
            />
          </QuestionStep>
        )}

        {step === "summary" && (
          <QuestionStep title="پس قرارمون این شد! 🥰">
            <SummaryCard data={data} />
            <ContinueButton
              label="قرار شد! ❤️"
              onClick={() => goTo("confirmed")}
            />
          </QuestionStep>
        )}

        {step === "confirmed" && (
          <div className="flex flex-col items-center gap-6 py-4 text-center">
            <span
              className="heart-badge inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-rose-500 text-4xl shadow-lg shadow-rose-200"
              aria-hidden
            >
              💕
            </span>
            <h2 className="text-2xl font-bold leading-relaxed text-[#4a2035]">
              خب دیگه، قرارمون قطعی شد 😎❤️
            </h2>
            <p className="text-base leading-8 text-[#7c3a5a]">
              منتظر دیدنت هستم — قراره خیلی باحال بشه!
            </p>
            <SummaryCard data={data} />
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-sm text-[#9d4b6a]/70">
        با عشق ساخته شده 💕
      </p>
    </main>
  );
}
