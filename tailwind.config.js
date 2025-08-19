// TailwindCSS config for Watermelon Social
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        watermelon: {
          red: "#ff3b3b",
          green: "#24a148",
          rind: "#2f855a"
        }
      },
      boxShadow: {
        soft: "0 10px 25px rgba(0,0,0,0.07)"
      },
      borderRadius: {
        "2xl": "1rem"
      }
    },
  },
  plugins: [],
};
