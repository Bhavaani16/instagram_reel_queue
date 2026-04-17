"use client";

import { motion } from "framer-motion";

type Props = {
  total: number;
  currentIndex: number;
  durationMs: number;
  playKey: string | number;
  paused?: boolean;
  onComplete: () => void;
};

export default function ProgressBars({
  total,
  currentIndex,
  durationMs,
  playKey,
  paused = false,
  onComplete,
}: Props) {
  return (
    <div className="flex gap-1 w-full">
      {Array.from({ length: total }).map((_, i) => {
        const state =
          i < currentIndex ? "done" : i === currentIndex ? "active" : "pending";
        return (
          <div
            key={i}
            className="relative h-[3px] flex-1 rounded-full bg-white/25 overflow-hidden"
          >
            {state === "done" && (
              <div className="absolute inset-0 bg-white rounded-full" />
            )}
            {state === "active" && (
              <motion.div
                key={`${playKey}-${i}`}
                className="absolute inset-y-0 left-0 bg-white rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: paused ? undefined : "100%" }}
                transition={{ duration: durationMs / 1000, ease: "linear" }}
                onAnimationComplete={() => {
                  if (!paused) onComplete();
                }}
                style={paused ? { width: undefined } : undefined}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
