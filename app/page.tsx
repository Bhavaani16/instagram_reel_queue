"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    title: "Auto-grouped",
    body: "When a friend fires off reels back-to-back, they collapse into a single swipeable queue.",
    emoji: "🧵",
  },
  {
    title: "Text breaks the queue",
    body: "The moment a text message shows up, the queue ends — your conversation stays intact.",
    emoji: "💬",
  },
  {
    title: "Swipe, don't bounce",
    body: "No more returning to chat between every reel. Swipe up, keep going, exit when you're done.",
    emoji: "📱",
  },
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-ink text-white overflow-hidden relative">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(800px 400px at 20% 0%, rgba(214,41,118,0.25), transparent), radial-gradient(700px 400px at 90% 20%, rgba(79,91,213,0.22), transparent), radial-gradient(600px 400px at 50% 100%, rgba(250,126,30,0.18), transparent)",
        }}
      />

      <nav className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-ig-ring p-[2px]">
            <div className="h-full w-full rounded-[10px] bg-ink flex items-center justify-center text-lg">
              ◐
            </div>
          </div>
          <span className="font-syne font-bold text-lg tracking-tight">
            Reels Queue
          </span>
        </div>
        <Link
          href="/chat"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/5 transition"
        >
          Open demo →
        </Link>
      </nav>

      <section className="relative z-10 px-6 md:px-10 pt-10 md:pt-20 pb-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
            a new DM behavior
          </span>
          <h1 className="mt-6 font-syne font-extrabold leading-[0.95] tracking-tight text-5xl md:text-7xl">
            Watch reels from friends
            <br />
            like they’re <span className="ig-gradient-text">one story</span>.
          </h1>
          <p className="mt-6 text-white/70 text-lg md:text-xl max-w-2xl">
            A demo feature for Instagram DMs. Consecutive reels from the same
            friend auto-collect into a vertical queue. Swipe through them like
            stories — no more bouncing back to chat between every clip.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/chat"
              className="group relative inline-flex items-center gap-2 rounded-full bg-white text-black font-semibold px-6 py-3 hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Enter the demo chat
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
            <Link
              href="/chat/maya"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-white/90 hover:bg-white/5 transition"
            >
              Jump to Maya’s thread
            </Link>
          </div>
        </motion.div>

        <div className="mt-20 grid md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] transition"
            >
              <div className="text-3xl mb-3">{f.emoji}</div>
              <div className="font-syne font-semibold text-lg">{f.title}</div>
              <p className="mt-1 text-sm text-white/65 leading-relaxed">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 grid md:grid-cols-[1.1fr,1fr] gap-10 items-center"
        >
          <div>
            <h2 className="font-syne text-3xl md:text-4xl font-bold leading-tight">
              It feels like stories,
              <br />
              but it lives inside your DMs.
            </h2>
            <p className="mt-4 text-white/65 leading-relaxed">
              When you open any reel in a batch, Reels Queue scans backward and
              forward for consecutive reels from the same sender. A text
              message — yours or theirs — cleanly ends the queue.
            </p>
            <ul className="mt-6 space-y-2 text-white/70 text-sm">
              <li>• Swipe up (or ↑ arrow) for the next reel</li>
              <li>• Tap a thumbnail to jump around the batch</li>
              <li>• Escape or the × button takes you home</li>
              <li>• Finish the batch → auto-return to the thread</li>
            </ul>
          </div>

          <div className="relative mx-auto phone-shell rounded-[2.2rem] border border-white/10 bg-[#0c0c0c] w-[280px] h-[560px] overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-8 bg-black flex items-center justify-center">
              <div className="h-4 w-24 rounded-full bg-black border border-white/10" />
            </div>
            <div className="absolute inset-0 pt-10 p-3 flex flex-col gap-2">
              <div className="text-xs text-white/50 text-center">
                from maya 🌸
              </div>
              <div className="flex-1 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-700 to-fuchsia-800 relative flex items-end">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent)]" />
                <div className="relative z-10 p-4 text-white">
                  <div className="text-5xl">🌌</div>
                  <div className="mt-3 text-sm font-semibold">@skyteller</div>
                  <div className="text-xs text-white/80 line-clamp-2">
                    I moved to iceland for 30 days and this is what the sky
                    looked like every night
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      i < 2
                        ? "bg-white"
                        : i === 2
                        ? "bg-white/60"
                        : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-24 flex items-center justify-between text-xs text-white/40">
          <span>a concept by the DM team · not shipping, just thinking out loud</span>
          <span>v0.1</span>
        </div>
      </section>
    </main>
  );
}
