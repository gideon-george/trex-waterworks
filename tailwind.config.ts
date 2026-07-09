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
        // Sampled from the Trexco logos — navy + steel/chrome
        navy: {
          DEFAULT: "#20314D",
          deep: "#17275B",
          800: "#1B2A42",
          900: "#141F33",
        },
        steel: {
          DEFAULT: "#9AA6B2",
          light: "#C3CCD6",
          dark: "#7C8894",
        },
        mist: "#F4F6F9",
        ink: "#161A20",
        "ink-soft": "#5B6472",
        water: "#2E7DFF",
        whatsapp: "#25D366",
        "whatsapp-dark": "#1DA851",
      },
      fontFamily: {
        heading: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22, 26, 32, 0.06), 0 8px 24px rgba(32, 49, 77, 0.08)",
        "card-hover":
          "0 2px 4px rgba(22, 26, 32, 0.08), 0 16px 40px rgba(32, 49, 77, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
