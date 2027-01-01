import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs: "320px",  // iPhone SE
      sm: "375px",  // iPhone 표준
      md: "390px",  // iPhone 14/15
      lg: "430px",  // iPhone 15 Plus/Pro Max
    },
    extend: {
      colors: {
        mcy: {
          canvas: "#f7f8fa",
          paper: "#fafbfc",
          ink: "#202124",
          muted: "#60636a",
          line: "#e5e6e9",
          soft: "#f2f3f5",
          blue: "#225fda",
          link: "#1954b9",
          selected: "#eaf1ff",
        },
        primary: "#fffcf6",
        secondary: "#f0f0f0",
        accent: "#b4dfc3",
      },
      fontFamily: {
        sans: ["Pretendard", "Noto Sans", "Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: {
        17: "17px",
      },
      spacing: {
        "main-calc": "calc(100dvh - 64px)",
      },
      keyframes: {
        "cell-picker-in": {
          from: { opacity: "0", translate: "0 1rem" },
        },
        "cell-picker-out": {
          to: { opacity: "0", translate: "0 1rem" },
        },
        "drawer-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "drawer-out": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(100%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "cell-picker-in": "cell-picker-in 180ms ease-out",
        "cell-picker-out": "cell-picker-out 120ms ease-in",
        "drawer-in": "drawer-in 0.3s ease-out",
        "drawer-out": "drawer-out 0.3s ease-in",
        "fade-up": "fade-up 0.6s ease forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
  corePlugins: {
    preflight: false,
  },
}

export default config
