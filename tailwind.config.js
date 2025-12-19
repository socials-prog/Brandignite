/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#004e92",
          sky: "#0075ff", // replace with your correct hex (you wrote #007fsf which is invalid)
          violet: "#5e35b1",
          magenta: "#c2188b",
        },
      },
      fontFamily: {
        mont: ["Montserrat", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
