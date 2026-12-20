/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      animation: {
        "loop-scroll": "loop-scroll 70s linear infinite",
        "loop-scroll-rev": "loop-scroll-rev 70s linear infinite",
        rise: "rise .6s cubic-bezier(.22,1,.36,1) both",
        "slide-in": "slide-in .38s cubic-bezier(.22,1,.36,1) both",
        "slide-out": "slide-out .22s ease-in both",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "none" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(2.5rem)" },
          to: { opacity: "1", transform: "none" },
        },
        "slide-out": {
          to: { opacity: "0", transform: "translateX(2.5rem)" },
        },
        "loop-scroll": {
          from: { transform: "translateX(50%)" },
          to: { transform: "translateX(-50%)" },
        },
        "loop-scroll-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(50%)" },
        },
      },
      colors: {
        // these follow the theme; the values are in src/index.css
        primary: "rgb(var(--primary) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        // stays dark in both themes
        night: "#151c2b",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21,28,43,.04), 0 8px 24px -12px rgba(21,28,43,.12)",
        lift: "0 2px 4px rgba(21,28,43,.04), 0 24px 48px -20px rgba(21,28,43,.25)",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        news: ['"Playfair Display"', "Georgia", "serif"],
        "body-serif": ['"Source Serif 4"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
