"use client";

import { useEffect } from "react";

export default function ScrollToHash() {
  useEffect(() => {
    const scroll = () => {
      const hash = window.location.hash?.slice(1);
      if (!hash) return;

      if (hash === "chat-bottom") {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth",
        });
        return;
      }

      const el = document.getElementById(hash);
      if (!el) return;

      const top =
        el.getBoundingClientRect().top + window.scrollY - 96; // header offset
      window.scrollTo({ top, behavior: "smooth" });

      el.classList.add(
        "ring-2",
        "ring-pink-400/70",
        "rounded-2xl",
        "transition-shadow",
      );
      setTimeout(() => {
        el.classList.remove("ring-2", "ring-pink-400/70");
      }, 1600);
    };

    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scroll);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return null;
}
