module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bgDark: "#0d1117",
        accent: "#0dbab1",
        accentHover: "#10d6cc",
        textLight: "#e6edf3"
      },
      boxShadow: {
        glow: "0 0 10px rgba(13, 186, 177, 0.8)"
      }
    }
  },
  plugins: []
};