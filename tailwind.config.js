/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        portfolio: {
          bg: "#F4EFEA",
          cardBg: "#EBE4DA",
          teal: "#0D4843",
          tealDark: "#0A3935",
          tealLight: "#1F6B64",
          mint: "#CFE6DF",
          pink: "#F5D6D8",
          navy: "#13233C",
          ribbon: "#B5D5CC",
        }
      },
      keyframes: {
        floatRibbon: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(1deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "0.9" },
        }
      },
      animation: {
        ribbon: "floatRibbon 10s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
