/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        "max-2xl": { max: "1200px" },
        "max-xl": { max: "1024px" },
        "max-lg": { max: "860px" },
        "max-md": { max: "768px" },
        "max-sm": { max: "640px" },
        "max-mob": { max: "544px" },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
