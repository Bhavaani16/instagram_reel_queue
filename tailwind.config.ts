import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        panel: "#121212",
        hairline: "#1f1f1f",
        mute: "#8a8a8a",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(236, 72, 153, 0.35)",
      },
      backgroundImage: {
        "ig-ring":
          "conic-gradient(from 180deg at 50% 50%, #feda75 0deg, #fa7e1e 90deg, #d62976 180deg, #962fbf 270deg, #4f5bd5 360deg)",
      },
      keyframes: {
        fadein: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadein: "fadein 400ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
