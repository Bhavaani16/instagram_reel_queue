"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import type { Reel } from "@/lib/data";

type Props = {
  queue: Reel[];
  currentIndex: number;
  watched: Set<string>;
  onJump: (idx: number) => void;
  onExit: () => void;
  participantName: string;
};

export default function QueueStrip({
  queue,
  currentIndex,
  watched,
  onJump,
  onExit,
  participantName,
}: Props) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.35, ease: "easeOut" }}
      className="absolute bottom-0 inset-x-0 z-30 pb-[max(env(safe-area-inset-bottom),1rem)]"
    >
      <div className="mx-auto max-w-lg px-3">
        <div className="glass rounded-2xl border border-white/10 p-2.5">
          <div className="flex items-center justify-between px-2 pb-2">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55">
              queue · {queue.length} reels from {participantName}
            </div>
            <div className="text-[11px] text-white/55">
              {Math.min(currentIndex + 1, queue.length)}/{queue.length}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {queue.map((reel, i) => {
              const isActive = i === currentIndex;
              const isWatched = watched.has(reel.id) && !isActive;
              return (
                <button
                  key={reel.id}
                  onClick={() => onJump(i)}
                  className={clsx(
                    "relative shrink-0 h-16 w-11 rounded-lg overflow-hidden border transition",
                    isActive
                      ? "border-white ring-2 ring-white/70"
                      : isWatched
                        ? "border-white/10 opacity-55"
                        : "border-white/15 hover:border-white/40",
                  )}
                  aria-label={`Jump to reel ${i + 1}`}
                >
                  <div
                    className={clsx(
                      "absolute inset-0 bg-gradient-to-br",
                      reel.bgGradient,
                    )}
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center text-xl">
                    {reel.emoji}
                  </div>
                  <div className="absolute bottom-0.5 left-0.5 right-0.5 text-[8px] text-white/90 truncate text-center font-medium">
                    {i + 1}
                  </div>
                  {isWatched && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                  )}
                </button>
              );
            })}

            <button
              onClick={onExit}
              className="relative shrink-0 h-16 w-11 rounded-lg border border-dashed border-white/25 bg-white/5 flex flex-col items-center justify-center gap-1 text-white/80 hover:bg-white/10 hover:text-white transition"
              aria-label="Back to chat"
            >
              <span className="text-lg leading-none">✉️</span>
              <span className="text-[8px] uppercase tracking-wider">chat</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
