import { notFound } from "next/navigation";
import { findReelContext } from "@/lib/data";
import ReelViewer from "@/components/ReelViewer";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const ctx = findReelContext(id);
  return {
    title: ctx
      ? `@${ctx.queue[ctx.startIndex].creatorHandle} — Reels Queue`
      : "Reel",
  };
}

export default async function ReelPage({ params }: Params) {
  const { id } = await params;
  const ctx = findReelContext(id);
  if (!ctx) notFound();

  return (
    <ReelViewer
      chat={ctx.chat}
      queue={ctx.queue}
      startIndex={ctx.startIndex}
      lastReelMessageId={ctx.lastReelMessageId}
      nextMessageId={ctx.nextMessageId}
    />
  );
}
