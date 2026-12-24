/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8B5CF6",
        secondary: "#D946EF",
        background: "#FFFFFF",
        "section-bg": "#F7F5FF",
        "card-bg": "#FFFFFF",
        "light-purple": "#EDE7FF",
        "light-pink": "#FCE7F3",
        heading: "#1E1B2E",
        text: "#6B6680",
        border: "#E9E3F5",
        ink: "#090710",
        violet: "#8B5CF6",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
