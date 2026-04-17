"use client";

import Link from "next/link";
import clsx from "clsx";
import type { Reel } from "@/lib/data";

type Props = {
  reel: Reel;
  fromMe: boolean;
  position?: "solo" | "first" | "middle" | "last";
  badge?: string;
};

export default function ReelCard({
  reel,
  fromMe,
  position = "solo",
  badge,
}: Props) {
  const corners = {
    solo: "rounded-[22px]",
    first: fromMe
      ? "rounded-[22px] rounded-br-[8px]"
      : "rounded-[22px] rounded-bl-[8px]",
    middle: fromMe
      ? "rounded-[22px] rounded-tr-[8px] rounded-br-[8px]"
      : "rounded-[22px] rounded-tl-[8px] rounded-bl-[8px]",
    last: fromMe
      ? "rounded-[22px] rounded-tr-[8px]"
      : "rounded-[22px] rounded-tl-[8px]",
  }[position];

  return (
    <div className={clsx("flex w-full", fromMe ? "justify-end" : "justify-start")}>
      <Link
        href={`/reel/${reel.id}`}
        className={clsx(
          "group relative block w-[72%] max-w-[260px] overflow-hidden border border-white/5 bg-black",
          corners,
        )}
      >
        <div
          className={clsx(
            "relative aspect-[9/14] w-full bg-gradient-to-br",
            reel.bgGradient,
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="text-[10px] font-semibold bg-black/50 backdrop-blur px-2 py-0.5 rounded-full text-white/90 flex items-center gap-1">
              <span>▶</span> reel
            </span>
            {badge && (
              <span className="text-[10px] font-semibold bg-white/15 backdrop-blur px-2 py-0.5 rounded-full text-white">
                {badge}
              </span>
            )}
          </div>

          <div className="absolute top-2.5 right-2.5 text-[10px] font-semibold bg-black/50 backdrop-blur px-2 py-0.5 rounded-full text-white/90">
            {reel.duration}
          </div>

          <div className="absolute inset-0 flex items-center justify-center text-7xl drop-shadow-lg group-active:scale-95 transition">
            {reel.emoji}
          </div>

          <div className="absolute bottom-0 inset-x-0 p-3">
            <div className="text-[13px] font-semibold text-white">
              @{reel.creatorHandle}
            </div>
            <div className="text-[12px] text-white/85 line-clamp-2 mt-0.5">
              {reel.caption}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
