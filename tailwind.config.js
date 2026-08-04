/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1C1917",
        cream: "#FAFAF9",
        gold: "#C19A6B",
        slate: "#292524",
        stone: "#E7E5E4",
        taupe: "#8B5A2B",
        wood: {
          100: "#F5E6D3",
          200: "#E6D0B3",
          400: "#C19A6B",
          600: "#8B5A2B",
          700: "#654321",
          900: "#3E2B1F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(62, 43, 31, 0.12)",
      },
    },
  },
  plugins: [],
};
