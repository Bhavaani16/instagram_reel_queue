"use client";

import { create } from "zustand";
import type { Reel } from "./data";

type QueueState = {
  chatId: string | null;
  queue: Reel[];
  index: number;
  watched: Set<string>;
  liked: Set<string>;

  setQueue: (chatId: string, queue: Reel[], startIndex: number) => void;
  nextReel: () => "advanced" | "end";
  prevReel: () => void;
  jumpToReel: (idx: number) => void;
  markWatched: (id: string) => void;
  toggleLike: (id: string) => void;
  reset: () => void;
};

export const useQueueStore = create<QueueState>((set, get) => ({
  chatId: null,
  queue: [],
  index: 0,
  watched: new Set<string>(),
  liked: new Set<string>(),

  setQueue: (chatId, queue, startIndex) =>
    set(() => ({
      chatId,
      queue,
      index: Math.max(0, Math.min(startIndex, queue.length - 1)),
    })),

  nextReel: () => {
    const { index, queue } = get();
    if (index >= queue.length - 1) return "end";
    set({ index: index + 1 });
    return "advanced";
  },

  prevReel: () => {
    const { index } = get();
    if (index <= 0) return;
    set({ index: index - 1 });
  },

  jumpToReel: (idx) => {
    const { queue } = get();
    if (idx < 0 || idx >= queue.length) return;
    set({ index: idx });
  },

  markWatched: (id) =>
    set((s) => {
      if (s.watched.has(id)) return {} as Partial<QueueState>;
      const next = new Set(s.watched);
      next.add(id);
      return { watched: next };
    }),

  toggleLike: (id) =>
    set((s) => {
      const next = new Set(s.liked);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { liked: next };
    }),

  reset: () =>
    set({ chatId: null, queue: [], index: 0 }),
}));
