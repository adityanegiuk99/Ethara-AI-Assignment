/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      colors: {
        ink: "#18211f",
        moss: "#596f3f",
        clay: "#c7673a",
        cream: "#f8f2e7",
        linen: "#fffaf1"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(24, 33, 31, 0.12)"
      }
    }
  },
  plugins: []
};
