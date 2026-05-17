import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        bg: "#050508",
        surface: "#0d1120",
        surface2: "#111827",
        accent: "#38bdf8",
        accent2: "#818cf8",
        gold: "#f59e0b",
        gold2: "#fcd34d",
        green: "#34d399",
        "text-main": "#f1f5f9",
        muted: "#94a3b8",
        dim: "#475569",
      },
      keyframes: {
        pulse_dot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.4)" },
        },
        float: {
          "0%, 100%": {
            transform:
              "perspective(1200px) rotateY(-18deg) rotateX(4deg) translateY(0)",
          },
          "50%": {
            transform:
              "perspective(1200px) rotateY(-18deg) rotateX(4deg) translateY(-14px)",
          },
        },
        chipFloat: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glowPulse: {
          "0%, 100%": {
            boxShadow:
              "0 0 50px rgba(56,189,248,.35), 0 8px 30px rgba(0,0,0,.4)",
          },
          "50%": {
            boxShadow:
              "0 0 70px rgba(56,189,248,.55), 0 8px 30px rgba(0,0,0,.4)",
          },
        },
        revealUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulse_dot: "pulse_dot 2s infinite",
        float: "float 5s ease-in-out infinite",
        chipFloat: "chipFloat 4s ease-in-out infinite",
        chipFloat2: "chipFloat 4s ease-in-out 1.5s infinite",
        chipFloat3: "chipFloat 4s ease-in-out 0.8s infinite",
        glowPulse: "glowPulse 3s ease-in-out infinite",
        revealUp: "revealUp 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};
export default config;
