import type { ReactNode } from "react";

interface QuestionStepProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function QuestionStep({ title, subtitle, children }: QuestionStepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold leading-relaxed text-[#4a2035] sm:text-[1.65rem]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm leading-7 text-[#7c3a5a]/80">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  );
}
