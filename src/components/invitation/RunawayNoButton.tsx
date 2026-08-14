"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DODGE_RADIUS = 200;
const BASE_DODGE_STEP = 130;

export function RunawayNoButton() {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [label, setLabel] = useState("نه 😐");
  const [isRunning, setIsRunning] = useState(false);

  const dodge = useCallback((pointerX: number, pointerY: number) => {
    const container = containerRef.current;
    const button = buttonRef.current;
    if (!container || !button) return;

    pointerRef.current = { x: pointerX, y: pointerY };

    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;

    const dx = pointerX - buttonCenterX;
    const dy = pointerY - buttonCenterY;
    const distance = Math.hypot(dx, dy);

    if (distance >= DODGE_RADIUS) return;

    setIsRunning(true);
    setLabel("نه فرار منه 😏");

    const maxX = Math.max(0, containerRect.width - buttonRect.width);
    const maxY = Math.max(0, containerRect.height - buttonRect.height);

    const closeness = 1 - distance / DODGE_RADIUS;
    const dodgeStep = BASE_DODGE_STEP + closeness * 100;

    const angle = Math.atan2(dy, dx);
    const pushX = -Math.cos(angle) * dodgeStep;
    const pushY = -Math.sin(angle) * dodgeStep;

    setPosition((prev) => {
      let nextX = prev.x + pushX;
      let nextY = prev.y + pushY;

      nextX = Math.max(0, Math.min(maxX, nextX));
      nextY = Math.max(0, Math.min(maxY, nextY));

      if (nextX === prev.x && nextY === prev.y) {
        const awayX = buttonCenterX - pointerX;
        const awayY = buttonCenterY - pointerY;
        const awayAngle = Math.atan2(awayY, awayX);
        nextX = Math.max(0, Math.min(maxX, maxX / 2 + Math.cos(awayAngle) * maxX * 0.45));
        nextY = Math.max(0, Math.min(maxY, maxY / 2 + Math.sin(awayAngle) * maxY * 0.45));
      }

      return { x: nextX, y: nextY };
    });
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const container = containerRef.current;
    const button = buttonRef.current;
    if (!container || !button) return;

    const maxX = Math.max(0, container.clientWidth - button.offsetWidth);
    const maxY = Math.max(0, container.clientHeight - button.offsetHeight);
    const { x: px, y: py } = pointerRef.current;

    const centerX = container.getBoundingClientRect().left + maxX / 2 + button.offsetWidth / 2;
    const centerY = container.getBoundingClientRect().top + maxY / 2 + button.offsetHeight / 2;
    const dx = px - centerX;
    const dy = py - centerY;
    const angle = Math.atan2(dy, dx);

    setPosition({
      x: Math.max(0, Math.min(maxX, maxX / 2 - Math.cos(angle) * maxX * 0.4)),
      y: Math.max(0, Math.min(maxY, maxY / 2 - Math.sin(angle) * maxY * 0.4)),
    });
  }, [isRunning]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => dodge(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) dodge(touch.clientX, touch.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [dodge]);

  return (
    <div
      ref={containerRef}
      className={[
        "relative w-full overflow-hidden transition-[height] duration-300 ease-out",
        isRunning ? "h-60 rounded-2xl bg-rose-50/40 sm:h-64" : "h-auto",
      ].join(" ")}
    >
      <button
        ref={buttonRef}
        type="button"
        style={
          isRunning
            ? { left: position.x, top: position.y }
            : undefined
        }
        className={[
          "flex items-center gap-3 rounded-2xl border-2 px-4 text-right select-none",
          "py-5 text-lg font-semibold",
          isRunning
            ? "absolute min-w-40 cursor-not-allowed border-white/80 bg-white/90 shadow-md transition-[left,top] duration-75 ease-out"
            : "relative w-full border-white/80 bg-white/80 transition-all duration-200 hover:border-rose-200 hover:bg-white hover:shadow-sm",
        ].join(" ")}
        onMouseEnter={(e) => dodge(e.clientX, e.clientY)}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) dodge(touch.clientX, touch.clientY);
        }}
        onClick={(e) => {
          e.preventDefault();
          dodge(e.clientX, e.clientY);
        }}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl">
          {isRunning ? "🏃" : "😐"}
        </span>
        <span className="flex-1 whitespace-nowrap text-[#4a2035]">{label}</span>
      </button>
    </div>
  );
}
