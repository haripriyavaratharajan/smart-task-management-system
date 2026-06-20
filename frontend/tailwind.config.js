/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202A",
        ocean: "#1F7A8C",
        ember: "#D95D39",
        leaf: "#2F9E44",
      },
    },
  },
  plugins: [],
};
