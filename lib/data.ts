export type Reel = {
  id: string;
  creatorHandle: string;
  caption: string;
  emoji: string;
  bgGradient: string;
  likes: string;
  comments: string;
  duration: string;
};

export type Message = {
  id: string;
  type: "text" | "reel";
  senderId: string;
  content?: string;
  reel?: Reel;
  timestamp: string;
};

export type Chat = {
  id: string;
  participantName: string;
  participantHandle: string;
  participantEmoji: string;
  messages: Message[];
};

export const ME = "me";

const r = (
  id: string,
  creatorHandle: string,
  caption: string,
  emoji: string,
  bgGradient: string,
  likes: string,
  comments: string,
  duration: string,
): Reel => ({ id, creatorHandle, caption, emoji, bgGradient, likes, comments, duration });

export const chats: Chat[] = [
  {
    id: "maya",
    participantName: "Maya Rivera",
    participantHandle: "mayarivera",
    participantEmoji: "🌸",
    messages: [
      {
        id: "m1",
        type: "text",
        senderId: "maya",
        content: "yo you up?? i just found the most unhinged corner of the internet",
        timestamp: "2:04 PM",
      },
      {
        id: "m2",
        type: "text",
        senderId: ME,
        content: "lol ofc I'm up, show me",
        timestamp: "2:05 PM",
      },
      {
        id: "m3",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-1",
          "pastapete",
          "POV: you're an italian grandmother watching your grandson microwave pasta 🍝",
          "🍝",
          "from-amber-500 via-orange-600 to-rose-700",
          "412K",
          "2.1K",
          "0:18",
        ),
        timestamp: "2:06 PM",
      },
      {
        id: "m4",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-2",
          "dogsofny",
          "this golden refused to leave the bodega until they gave him a bagel",
          "🐕",
          "from-yellow-400 via-amber-500 to-orange-600",
          "89K",
          "540",
          "0:12",
        ),
        timestamp: "2:06 PM",
      },
      {
        id: "m5",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-3",
          "skyteller",
          "I moved to iceland for 30 days and this is what the sky looked like every night 🌌",
          "🌌",
          "from-indigo-600 via-purple-700 to-fuchsia-800",
          "1.2M",
          "8.4K",
          "0:24",
        ),
        timestamp: "2:06 PM",
      },
      {
        id: "m6",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-4",
          "kitchennook",
          "no bc why is this 4 ingredient tiramisu better than the real thing",
          "🍰",
          "from-rose-400 via-pink-500 to-red-600",
          "320K",
          "1.9K",
          "0:21",
        ),
        timestamp: "2:07 PM",
      },
      {
        id: "m7",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-5",
          "tinyplanetco",
          "we built a whole apartment inside a subway car and nobody noticed for 3 weeks",
          "🚇",
          "from-emerald-500 via-teal-600 to-cyan-700",
          "612K",
          "3.3K",
          "0:30",
        ),
        timestamp: "2:07 PM",
      },
      {
        id: "m8",
        type: "text",
        senderId: ME,
        content: "okay the iceland one actually broke me 😭",
        timestamp: "2:15 PM",
      },
      {
        id: "m9",
        type: "text",
        senderId: "maya",
        content: "RIGHT?? okay more incoming",
        timestamp: "2:15 PM",
      },
      {
        id: "m10",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-6",
          "latteartking",
          "I made a latte art portrait of my cat and she was NOT flattered",
          "☕",
          "from-amber-700 via-stone-700 to-neutral-900",
          "74K",
          "420",
          "0:15",
        ),
        timestamp: "2:16 PM",
      },
      {
        id: "m11",
        type: "reel",
        senderId: "maya",
        reel: r(
          "reel-7",
          "vaporvibes",
          "playing a shopping mall piano in 1997 aesthetic (wait for the drop)",
          "🎹",
          "from-fuchsia-500 via-purple-600 to-indigo-700",
          "205K",
          "1.1K",
          "0:27",
        ),
        timestamp: "2:16 PM",
      },
    ],
  },
  {
    id: "jordan",
    participantName: "Jordan Okafor",
    participantHandle: "jordanok",
    participantEmoji: "🛹",
    messages: [
      {
        id: "j1",
        type: "text",
        senderId: "jordan",
        content: "skate vids incoming, don't judge my taste",
        timestamp: "11:02 AM",
      },
      {
        id: "j2",
        type: "reel",
        senderId: "jordan",
        reel: r(
          "reel-j1",
          "concretewave",
          "first time landing a kickflip at the downtown banks 🛹",
          "🛹",
          "from-zinc-600 via-stone-700 to-neutral-900",
          "44K",
          "210",
          "0:14",
        ),
        timestamp: "11:03 AM",
      },
      {
        id: "j3",
        type: "reel",
        senderId: "jordan",
        reel: r(
          "reel-j2",
          "boardcrumbs",
          "my board snapped on the last trick and we kept filming lol",
          "💥",
          "from-red-500 via-rose-600 to-fuchsia-700",
          "88K",
          "612",
          "0:19",
        ),
        timestamp: "11:03 AM",
      },
      {
        id: "j4",
        type: "reel",
        senderId: "jordan",
        reel: r(
          "reel-j3",
          "nightbowl",
          "empty skatepark at 2am hits different",
          "🌙",
          "from-sky-700 via-indigo-800 to-violet-900",
          "127K",
          "803",
          "0:22",
        ),
        timestamp: "11:04 AM",
      },
      {
        id: "j5",
        type: "text",
        senderId: ME,
        content: "bro the second one is insane",
        timestamp: "11:20 AM",
      },
    ],
  },
  {
    id: "priya",
    participantName: "Priya Anand",
    participantHandle: "priyaaa",
    participantEmoji: "🧋",
    messages: [
      {
        id: "p1",
        type: "text",
        senderId: "priya",
        content: "okay last one from me tonight I promise",
        timestamp: "10:41 PM",
      },
      {
        id: "p2",
        type: "reel",
        senderId: "priya",
        reel: r(
          "reel-p1",
          "bobalore",
          "ranking every boba spot in queens — a deeply unserious investigation",
          "🧋",
          "from-amber-300 via-orange-400 to-rose-500",
          "33K",
          "198",
          "0:28",
        ),
        timestamp: "10:42 PM",
      },
      {
        id: "p3",
        type: "reel",
        senderId: "priya",
        reel: r(
          "reel-p2",
          "bobalore",
          "part 2: the one that made me cry (positively)",
          "😭",
          "from-pink-400 via-rose-500 to-red-600",
          "41K",
          "260",
          "0:20",
        ),
        timestamp: "10:42 PM",
      },
    ],
  },
];

export function getChatById(id: string): Chat | undefined {
  return chats.find((c) => c.id === id);
}

export function findReelContext(reelId: string):
  | {
      chat: Chat;
      queue: Reel[];
      startIndex: number;
      lastReelMessageId: string;
      nextMessageId: string | null;
    }
  | null {
  for (const chat of chats) {
    const idx = chat.messages.findIndex(
      (m) => m.type === "reel" && m.reel?.id === reelId,
    );
    if (idx === -1) continue;
    const senderId = chat.messages[idx].senderId;

    let start = idx;
    while (start > 0) {
      const prev = chat.messages[start - 1];
      if (prev.type === "reel" && prev.senderId === senderId) start -= 1;
      else break;
    }

    let end = idx;
    while (end < chat.messages.length - 1) {
      const next = chat.messages[end + 1];
      if (next.type === "reel" && next.senderId === senderId) end += 1;
      else break;
    }

    const queue: Reel[] = [];
    for (let i = start; i <= end; i++) {
      const m = chat.messages[i];
      if (m.reel) queue.push(m.reel);
    }

    const lastReelMessageId = chat.messages[end].id;
    const nextMessageId =
      end + 1 < chat.messages.length ? chat.messages[end + 1].id : null;

    return {
      chat,
      queue,
      startIndex: idx - start,
      lastReelMessageId,
      nextMessageId,
    };
  }
  return null;
}
