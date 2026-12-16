import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071930",
        gold: "#8a6925",
        "gold-light": "#d7b45f"
      }
    }
  }
};

export default config;
