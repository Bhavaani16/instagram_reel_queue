import Link from "next/link";
import { chats, ME } from "@/lib/data";

export const metadata = {
  title: "Inbox — Reels Queue",
};

function lastPreview(chat: (typeof chats)[number]) {
  const last = chat.messages[chat.messages.length - 1];
  if (!last) return { text: "", isYou: false };
  const isYou = last.senderId === ME;
  const text =
    last.type === "text"
      ? last.content ?? ""
      : `sent a reel · @${last.reel?.creatorHandle}`;
  return { text, isYou };
}

function reelBatchCount(chat: (typeof chats)[number]) {
  let max = 0;
  let run = 0;
  let lastSender: string | null = null;
  for (const m of chat.messages) {
    if (m.type === "reel" && m.senderId === lastSender) {
      run += 1;
    } else if (m.type === "reel") {
      run = 1;
      lastSender = m.senderId;
    } else {
      run = 0;
      lastSender = null;
    }
    if (run > max) max = run;
  }
  return max;
}

export default function Inbox() {
  return (
    <main className="min-h-screen bg-ink text-white">
      <header className="sticky top-0 z-20 glass border-b border-white/5">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="text-white/70 hover:text-white transition text-xl"
            aria-label="Back"
          >
            ←
          </Link>
          <h1 className="font-syne font-bold text-lg tracking-tight">
            your DMs
          </h1>
          <button className="text-xl opacity-70" aria-label="Compose">
            ✎
          </button>
        </div>
      </header>

      <section className="max-w-2xl mx-auto px-3 py-4">
        <div className="px-2 pb-3 text-xs text-white/45 uppercase tracking-[0.15em]">
          messages
        </div>

        <ul className="space-y-1">
          {chats.map((chat) => {
            const { text, isYou } = lastPreview(chat);
            const batch = reelBatchCount(chat);
            return (
              <li key={chat.id}>
                <Link
                  href={`/chat/${chat.id}`}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3 hover:bg-white/5 transition"
                >
                  <div className="h-14 w-14 shrink-0 rounded-full bg-ig-ring p-[2px]">
                    <div className="h-full w-full rounded-full bg-[#1a1a1a] flex items-center justify-center text-2xl">
                      {chat.participantEmoji}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-semibold truncate">
                        {chat.participantName}
                      </div>
                      {batch >= 2 && (
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-pink-300/90 bg-pink-500/10 border border-pink-500/20 px-2 py-0.5 rounded-full">
                          {batch}-reel queue
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-white/55 truncate">
                      {isYou ? "you: " : ""}
                      {text}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center text-xs text-white/30">
          tap a chat — any chat with a queue badge will demo the feature
        </div>
      </section>
    </main>
  );
}
