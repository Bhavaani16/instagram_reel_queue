# Reels Queue

An Instagram-inspired concept demo built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

> When a friend sends you multiple reels back-to-back in a DM, they auto-group into a swipeable vertical queue — like stories, but inside your inbox. The queue breaks at the first text message.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Try the feature

1. Land on `/` and hit **Enter the demo chat**.
2. Pick **Maya Rivera** — she has the biggest queue (5 reels, then text, then 2 more).
3. Tap any reel inside a grouped batch.
4. On `/reel/[id]`:
   - **Swipe up** (touch) or press **↑** to go to the next reel
   - **Tap a thumbnail** in the bottom queue strip to jump
   - **Tap the reel** to pause / resume the auto-progress
   - **Press Esc** or the **×** button to exit back to the chat
   - Each reel auto-advances after 10 seconds
   - Watched reels show a ✓ in the strip
   - After the last reel, you’re dropped back into the thread

## Project layout

```
app/
  page.tsx            landing
  chat/page.tsx       inbox
  chat/[id]/page.tsx  DM thread (reels visually grouped)
  reel/[id]/page.tsx  fullscreen reel viewer
components/
  ChatBubble.tsx
  ReelCard.tsx
  ReelViewer.tsx      framer-motion swipe + keyboard
  QueueStrip.tsx      bottom thumbnail strip w/ ✓ watched state
  ProgressBars.tsx    auto-advancing stories-style bars
lib/
  data.ts             all mock chats / reels + findReelContext()
  store.ts            zustand: queue, index, watched, liked
```

## Queue logic

`findReelContext(reelId)` (in `lib/data.ts`) is the source of truth:

1. Locate the reel’s position inside its chat.
2. Walk **backward** from that message, collecting consecutive reels from the same sender. Stop at any text message or a different sender.
3. Walk **forward** from that message with the same rule.
4. Return the chat, the ordered queue, and the starting index.

On mount, `ReelViewer` hydrates Zustand with that queue. `nextReel()` increments the pointer; when it overflows the queue, the router pushes back to `/chat/[id]`.

## Interaction map

| Gesture / key    | Action                           |
|------------------|----------------------------------|
| Swipe up / ↑     | Next reel (exit at end)          |
| Swipe down / ↓   | Previous reel                    |
| Tap reel         | Pause / resume progress          |
| Space            | Pause / resume                   |
| L                | Toggle like                      |
| Thumbnail tap    | Jump to that reel                |
| Esc / ×          | Exit to chat                     |

## Design notes

- Dark-only (`#080808` base) with Instagram gradient accents (`bg-ig-ring`).
- Typography: **Syne** (headings) and **DM Sans** (body) via `next/font`.
- Queue strip slides up with a blurred `glass` backdrop.
- Fullscreen reels use `AnimatePresence` with directional `y` transitions for the stories feel.
