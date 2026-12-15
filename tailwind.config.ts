import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { burgundy: "#650E18", wine: "#8C2630", cream: "#F5E8D8", ivory: "#F8F3EA", ink: "#211518", rose: "#D6C4B8" },
    fontFamily: { display: ["var(--font-sora)", "system-ui", "sans-serif"], sans: ["var(--font-inter)", "system-ui", "sans-serif"], serif: ["var(--font-serif)", "Georgia", "serif"] },
  } },
  plugins: [],
} satisfies Config;
