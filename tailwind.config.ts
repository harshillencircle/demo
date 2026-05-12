import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        hero: ["4.5rem", { lineHeight: "1.1", fontWeight: "800" }],
        h1: ["3.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["3rem", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["2.25rem", { lineHeight: "1.3", fontWeight: "600" }],
        h4: ["1.75rem", { lineHeight: "1.4", fontWeight: "600" }],
        bodyLarge: ["1.25rem", { lineHeight: "1.6", fontWeight: "400" }],
        body: ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};

export default config;
