import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pipe: {
          bg:      "#FFFBF5",
          warm:    "#FAF5EE",
          surface: "#FFFFFF",
          "surface-hover": "#FEF9F3",
          "surface-active": "#FDF5EC",
          border:  "rgba(0,0,0,0.08)",
          ink:     "#1C1917",
          amber:   { DEFAULT: "#D97706", light: "#F59E0B" },
          muted:   "#A8A29E",
          success: "#22C55E",
          error:   "#EF4444",
          blue:    "#3B82F6",
          purple:  "#8B5CF6",
          pink:    "#EC4899",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body:    ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono:    ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "deal-scroll": { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        reveal:  { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        "deal-scroll": "deal-scroll 40s linear infinite",
        reveal: "reveal 0.8s cubic-bezier(.25,.46,.45,.94) forwards",
      },
    },
  },
  plugins: [],
}
export default config
