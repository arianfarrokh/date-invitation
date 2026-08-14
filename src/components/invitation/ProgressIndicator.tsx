import { PROGRESS_STEPS } from "@/src/lib/invitation-config";
import type { Step } from "@/src/types/invitation";

interface ProgressIndicatorProps {
  currentStep: Step;
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = PROGRESS_STEPS.indexOf(currentStep);

  if (currentIndex === -1) return null;

  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      {PROGRESS_STEPS.map((step, index) => {
        const isActive = index === currentIndex;
        const isDone = index < currentIndex;

        return (
          <div
            key={step}
            className={[
              "h-2 rounded-full transition-all duration-300",
              isActive ? "w-6 bg-rose-500" : isDone ? "w-2 bg-rose-300" : "w-2 bg-rose-100",
            ].join(" ")}
            aria-hidden
          />
        );
      })}
    </div>
  );
}
