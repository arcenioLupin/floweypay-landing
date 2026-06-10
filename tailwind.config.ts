import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        flowey: {
          primary: "#2563EB",
          secondary: "#0EA5E9",
          success: "#22C55E",
          warning: "#F97316",
          error: "#EF4444",
          bg: "#F9FAFB",
          surface: "#FFFFFF",
          border: "#E5E7EB",
          text: "#111827",
          muted: "#6B7280",
        },
      },
    },
  },
  plugins: [],
};

export default config;
