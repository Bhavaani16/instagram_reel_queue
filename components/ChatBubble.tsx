import clsx from "clsx";

type Props = {
  fromMe: boolean;
  text: string;
  timestamp?: string;
  showTail?: boolean;
};

export default function ChatBubble({
  fromMe,
  text,
  timestamp,
  showTail = true,
}: Props) {
  return (
    <div
      className={clsx(
        "flex w-full",
        fromMe ? "justify-end" : "justify-start",
      )}
    >
      <div className={clsx("max-w-[78%] flex flex-col", fromMe ? "items-end" : "items-start")}>
        <div
          className={clsx(
            "px-4 py-2.5 text-[15px] leading-snug",
            fromMe
              ? "bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white"
              : "bg-[#1f1f1f] text-white",
            showTail
              ? fromMe
                ? "rounded-[22px] rounded-br-[6px]"
                : "rounded-[22px] rounded-bl-[6px]"
              : "rounded-[22px]",
          )}
        >
          {text}
        </div>
        {timestamp && (
          <div className="mt-1 text-[10px] text-white/35 px-2">{timestamp}</div>
        )}
      </div>
    </div>
  );
}
