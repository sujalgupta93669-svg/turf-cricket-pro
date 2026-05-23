import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        turf: {
          ink: "#07120f",
          moss: "#12372a",
          emerald: "#00f59f",
          cyan: "#2be7ff",
          gold: "#ffd166",
          danger: "#ff4d6d"
        }
      },
      boxShadow: {
        neon: "0 0 28px rgba(43, 231, 255, 0.28)",
        emerald: "0 0 34px rgba(0, 245, 159, 0.25)"
      },
      backgroundImage: {
        "field-grid": "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        spinBall: {
          "0%": { transform: "rotate(0deg) scale(1)" },
          "50%": { transform: "rotate(180deg) scale(1.08)" },
          "100%": { transform: "rotate(360deg) scale(1)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        spinBall: "spinBall 1.4s linear infinite",
        shimmer: "shimmer 4s linear infinite"
      }
    }
  },
  plugins: [
    animate,
    plugin(({ addVariant }) => {
      addVariant("light", ".light &");
    })
  ]
};

export default config;
