"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  type PanInfo,
} from "framer-motion";
import clsx from "clsx";
import type { Chat, Reel } from "@/lib/data";
import { useQueueStore } from "@/lib/store";
import ProgressBars from "./ProgressBars";
import QueueStrip from "./QueueStrip";

type Props = {
  chat: Chat;
  queue: Reel[];
  startIndex: number;
  nextMessageId: string | null;
  lastReelMessageId: string;
};

const REEL_DURATION_MS = 10_000;
const SWIPE_THRESHOLD = 80;
const SWIPE_VELOCITY = 400;

export default function ReelViewer({
  chat,
  queue,
  startIndex,
  nextMessageId,
  lastReelMessageId,
}: Props) {
  const router = useRouter();
  const setQueue = useQueueStore((s) => s.setQueue);
  const index = useQueueStore((s) => s.index);
  const storeQueue = useQueueStore((s) => s.queue);
  const storeChatId = useQueueStore((s) => s.chatId);
  const nextReel = useQueueStore((s) => s.nextReel);
  const prevReel = useQueueStore((s) => s.prevReel);
  const jumpToReel = useQueueStore((s) => s.jumpToReel);
  const markWatched = useQueueStore((s) => s.markWatched);
  const toggleLike = useQueueStore((s) => s.toggleLike);
  const watched = useQueueStore((s) => s.watched);
  const liked = useQueueStore((s) => s.liked);

  // Hydrate the store synchronously on first render so swipes / arrows that
  // fire on the very first interaction read the right index.
  const hydratedRef = useRef(false);
  if (!hydratedRef.current) {
    if (
      storeChatId !== chat.id ||
      storeQueue.length !== queue.length ||
      storeQueue[0]?.id !== queue[0]?.id ||
      index !== startIndex
    ) {
      setQueue(chat.id, queue, startIndex);
    }
    hydratedRef.current = true;
  }

  const ready = storeQueue.length > 0 && storeChatId === chat.id;
  const safeIndex = Math.max(0, Math.min(index, queue.length - 1));
  const current = ready ? storeQueue[safeIndex] : queue[startIndex];

  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    if (!current) return;
    markWatched(current.id);
  }, [current, markWatched]);

  const exitToChat = useCallback(
    (mode: "exit" | "end" = "exit") => {
      const anchor =
        mode === "end"
          ? nextMessageId
            ? `#msg-${nextMessageId}`
            : `#chat-bottom`
          : `#msg-${lastReelMessageId}`;
      router.push(`/chat/${chat.id}${anchor}`);
    },
    [router, chat.id, nextMessageId, lastReelMessageId],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    const result = nextReel();
    if (result === "end") {
      exitToChat("end");
    } else {
      setPlayKey((k) => k + 1);
    }
  }, [nextReel, exitToChat]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    prevReel();
    setPlayKey((k) => k + 1);
  }, [prevReel]);

  // Keep latest handlers in a ref so the keydown listener (bound once) always
  // sees the most recent versions.
  const handlersRef = useRef({ goNext, goPrev, exitToChat, toggleLike, current });
  handlersRef.current = { goNext, goPrev, exitToChat, toggleLike, current };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const h = handlersRef.current;
      if (e.key === "Escape") {
        e.preventDefault();
        h.exitToChat("exit");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        h.goNext();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        h.goPrev();
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      } else if (e.key.toLowerCase() === "l" && h.current) {
        h.toggleLike(h.current.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onDragEnd = useCallback(
    (_e: unknown, info: PanInfo) => {
      setPaused(false);
      const dy = info.offset.y;
      const vy = info.velocity.y;
      if (dy < -SWIPE_THRESHOLD || vy < -SWIPE_VELOCITY) {
        goNext();
      } else if (dy > SWIPE_THRESHOLD || vy > SWIPE_VELOCITY) {
        goPrev();
      }
    },
    [goNext, goPrev],
  );

  const onJump = useCallback(
    (idx: number) => {
      setDirection(idx > safeIndex ? 1 : -1);
      jumpToReel(idx);
      setPlayKey((k) => k + 1);
    },
    [jumpToReel, safeIndex],
  );

  const variants = useMemo(
    () => ({
      enter: (dir: 1 | -1) => ({
        y: dir > 0 ? "100%" : "-100%",
        opacity: 0.5,
        scale: 0.97,
      }),
      center: { y: "0%", opacity: 1, scale: 1 },
      exit: (dir: 1 | -1) => ({
        y: dir > 0 ? "-100%" : "100%",
        opacity: 0.4,
        scale: 0.97,
      }),
    }),
    [],
  );

  if (!current) return null;

  const isLiked = liked.has(current.id);

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden select-none touch-none">
      <div className="absolute inset-x-0 top-0 z-40 pt-[max(env(safe-area-inset-top),0.75rem)]">
        <div className="mx-auto max-w-lg px-4">
          <ProgressBars
            total={queue.length}
            currentIndex={safeIndex}
            durationMs={REEL_DURATION_MS}
            playKey={playKey}
            paused={paused}
            onComplete={goNext}
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="w-10" />
            <div className="glass rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/90 flex items-center gap-1.5">
              <span className="text-sm">{chat.participantEmoji}</span>
              <span className="font-medium">from</span>
              <span className="font-semibold">
                {chat.participantName.split(" ")[0]}
              </span>
            </div>
            <button
              onClick={() => exitToChat("exit")}
              className="h-10 w-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/90 hover:bg-white/10"
              aria-label="Exit to chat"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Drag wrapper — stays mounted, snaps back to origin. The slide-in /
          slide-out is handled by the AnimatePresence child. */}
      <motion.div
        key="drag-wrap"
        drag="y"
        dragSnapToOrigin
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.35}
        dragMomentum={false}
        onDragStart={() => setPaused(true)}
        onDragEnd={onDragEnd}
        className="absolute inset-0 z-20 mx-auto max-w-lg cursor-grab active:cursor-grabbing"
      >
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("[data-action]")) return;
              setPaused((p) => !p);
            }}
            className="absolute inset-0"
          >
            <div
              className={clsx(
                "absolute inset-0 bg-gradient-to-br",
                current.bgGradient,
              )}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                key={`${current.id}-emoji`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="text-[160px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              >
                {current.emoji}
              </motion.div>
            </div>

            {paused && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="glass rounded-full border border-white/20 px-4 py-2 text-sm">
                  paused · tap to resume
                </div>
              </div>
            )}

            <div className="absolute bottom-36 left-4 right-20 pointer-events-none">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-ig-ring p-[2px]">
                  <div className="h-full w-full rounded-full bg-black flex items-center justify-center text-base">
                    {current.emoji}
                  </div>
                </div>
                <div>
                  <div className="text-[14px] font-semibold">
                    @{current.creatorHandle}
                  </div>
                  <div className="text-[11px] text-white/75">
                    {current.duration} · original audio
                  </div>
                </div>
              </div>
              <div className="mt-2 text-[14px] leading-snug text-white/95 line-clamp-3">
                {current.caption}
              </div>
            </div>

            <div className="absolute bottom-36 right-3 flex flex-col items-center gap-4">
              <button
                data-action
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(current.id);
                }}
                className="flex flex-col items-center gap-1"
                aria-label="Like"
              >
                <div
                  className={clsx(
                    "h-11 w-11 rounded-full glass border flex items-center justify-center text-xl transition",
                    isLiked
                      ? "border-rose-500/60 text-rose-400 scale-110"
                      : "border-white/15 text-white",
                  )}
                >
                  {isLiked ? "❤️" : "🤍"}
                </div>
                <span className="text-[11px] text-white/85 font-medium">
                  {current.likes}
                </span>
              </button>

              <button
                data-action
                className="flex flex-col items-center gap-1"
                aria-label="Comment"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-11 w-11 rounded-full glass border border-white/15 flex items-center justify-center text-xl">
                  💬
                </div>
                <span className="text-[11px] text-white/85 font-medium">
                  {current.comments}
                </span>
              </button>

              <button
                data-action
                className="flex flex-col items-center gap-1"
                aria-label="Share"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-11 w-11 rounded-full glass border border-white/15 flex items-center justify-center text-xl">
                  ➤
                </div>
                <span className="text-[11px] text-white/85 font-medium">
                  share
                </span>
              </button>

              <button
                data-action
                className="flex flex-col items-center gap-1"
                aria-label="More"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-11 w-11 rounded-full glass border border-white/15 flex items-center justify-center text-xl">
                  ⋯
                </div>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20" />

      <div className="relative z-30">
        <QueueStrip
          queue={queue}
          currentIndex={safeIndex}
          watched={watched}
          onJump={onJump}
          onExit={() => exitToChat("end")}
          participantName={chat.participantName.split(" ")[0]}
        />
      </div>

      <div className="absolute bottom-2 inset-x-0 z-30 text-center text-[10px] text-white/35 pointer-events-none">
        swipe up · ↑ arrow · esc to exit · space to pause
      </div>

      {/* Invisible click overlays at top/bottom thirds for tap-to-navigate
          (Instagram-style). Sits *behind* the action buttons so they still
          work. */}
      <button
        type="button"
        aria-label="Previous reel"
        onClick={goPrev}
        className="absolute left-0 top-24 h-[35%] w-1/3 z-10"
      />
      <button
        type="button"
        aria-label="Next reel"
        onClick={goNext}
        className="absolute right-0 top-24 h-[35%] w-1/3 z-10"
      />
    </div>
  );
}
