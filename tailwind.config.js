/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      animation: {
        "loop-scroll": "loop-scroll 70s linear infinite",
        "loop-scroll-rev": "loop-scroll-rev 70s linear infinite",
      },
      keyframes: {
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
        primary: "#3238f2",
        ink: "#151c2b",
        paper: "#faf8f5",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21,28,43,.04), 0 8px 24px -12px rgba(21,28,43,.12)",
        lift: "0 2px 4px rgba(21,28,43,.04), 0 24px 48px -20px rgba(21,28,43,.25)",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
