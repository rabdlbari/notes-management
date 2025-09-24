const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/*.{js,ts,jsx,tsx}",
    "./components/ui/*.{js,ts,jsx,tsx}",
  ],
  plugins: ["@tailwindcss/postcss", require("@tailwindcss/typography")],
};

export default config;
