import Link from "next/link";
import { notFound } from "next/navigation";
import { getChatById, ME, type Message } from "@/lib/data";
import ChatBubble from "@/components/ChatBubble";
import ReelCard from "@/components/ReelCard";
import ScrollToHash from "@/components/ScrollToHash";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const chat = getChatById(id);
  return {
    title: chat ? `${chat.participantName} — Reels Queue` : "Chat",
  };
}

type Group =
  | { kind: "text"; msg: Message }
  | { kind: "reelGroup"; senderId: string; msgs: Message[] };

function groupMessages(messages: Message[]): Group[] {
  const out: Group[] = [];
  for (const m of messages) {
    if (m.type === "text") {
      out.push({ kind: "text", msg: m });
      continue;
    }
    const last = out[out.length - 1];
    if (
      last &&
      last.kind === "reelGroup" &&
      last.senderId === m.senderId
    ) {
      last.msgs.push(m);
    } else {
      out.push({ kind: "reelGroup", senderId: m.senderId, msgs: [m] });
    }
  }
  return out;
}

export default async function Thread({ params }: Params) {
  const { id } = await params;
  const chat = getChatById(id);
  if (!chat) notFound();

  const groups = groupMessages(chat.messages);

  return (
    <main className="min-h-screen bg-ink text-white flex flex-col">
      <header className="sticky top-0 z-20 glass border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link
            href="/chat"
            className="text-white/80 hover:text-white text-xl px-1"
            aria-label="Back to inbox"
          >
            ←
          </Link>
          <div className="h-9 w-9 rounded-full bg-ig-ring p-[2px]">
            <div className="h-full w-full rounded-full bg-[#1a1a1a] flex items-center justify-center text-lg">
              {chat.participantEmoji}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm leading-tight truncate">
              {chat.participantName}
            </div>
            <div className="text-[11px] text-white/50 truncate">
              @{chat.participantHandle} · active now
            </div>
          </div>
          <button className="text-lg opacity-70" aria-label="Call">📞</button>
          <button className="text-lg opacity-70" aria-label="Video">🎥</button>
        </div>
      </header>

      <ScrollToHash />

      <section className="flex-1 max-w-2xl w-full mx-auto px-4 py-5 space-y-3">
        <div id="chat-top" className="h-0" />
        {groups.map((g, gi) => {
          if (g.kind === "text") {
            const fromMe = g.msg.senderId === ME;
            return (
              <div key={g.msg.id} id={`msg-${g.msg.id}`} className="scroll-mt-24">
                <ChatBubble
                  fromMe={fromMe}
                  text={g.msg.content ?? ""}
                  timestamp={g.msg.timestamp}
                />
              </div>
            );
          }

          const fromMe = g.senderId === ME;
          const isQueue = g.msgs.length >= 2;
          return (
            <div
              key={`group-${gi}`}
              id={`msg-${g.msgs[0].id}`}
              className={`flex flex-col ${fromMe ? "items-end" : "items-start"} gap-1.5 scroll-mt-24`}
            >
              {g.msgs.slice(1).map((m) => (
                <span
                  key={`anchor-${m.id}`}
                  id={`msg-${m.id}`}
                  className="block h-0 -mt-2"
                  aria-hidden
                />
              ))}
              {isQueue && (
                <div
                  className={`flex items-center gap-2 text-[11px] text-white/55 px-1 ${
                    fromMe ? "flex-row-reverse" : ""
                  }`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-200 px-2 py-0.5 font-medium">
                    ✨ queue of {g.msgs.length}
                  </span>
                  <span>
                    swipe through them like a story · tap any to start
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-1 w-full items-stretch">
                {g.msgs.map((m, i) => {
                  const position =
                    g.msgs.length === 1
                      ? "solo"
                      : i === 0
                        ? "first"
                        : i === g.msgs.length - 1
                          ? "last"
                          : "middle";
                  return (
                    <ReelCard
                      key={m.id}
                      reel={m.reel!}
                      fromMe={fromMe}
                      position={position}
                      badge={isQueue ? `${i + 1}/${g.msgs.length}` : undefined}
                    />
                  );
                })}
              </div>
              <div
                className={`text-[10px] text-white/35 px-2 ${
                  fromMe ? "text-right" : "text-left"
                }`}
              >
                {g.msgs[g.msgs.length - 1].timestamp}
              </div>
            </div>
          );
        })}
        <div id="chat-bottom" className="h-0" />
      </section>

      <footer className="sticky bottom-0 glass border-t border-white/5">
        <div className="max-w-2xl mx-auto px-3 py-3 flex items-center gap-2">
          <button className="h-10 w-10 rounded-full bg-white/5 border border-white/10 text-lg" aria-label="Camera">
            📷
          </button>
          <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white/45">
            <span>Message…</span>
          </div>
          <button className="text-lg opacity-70" aria-label="Voice">🎙️</button>
          <button className="text-lg opacity-70" aria-label="Photo">🖼️</button>
          <button className="text-lg opacity-70" aria-label="Sticker">😊</button>
        </div>
      </footer>
    </main>
  );
}
