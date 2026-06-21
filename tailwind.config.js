/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cyan-primary": "hsl(180, 66%, 49%)",
        "cyan-light":   "hsl(180, 57%, 75%)",
        "purple-dark":  "hsl(257, 27%, 26%)",
        "red-error":    "hsl(0, 87%, 67%)",
        "gray-muted":   "hsl(257, 7%, 63%)",
        "gray-heading": "hsl(255, 11%, 22%)",
        "gray-border":  "hsl(0, 0%, 75%)",
        "gray-footer":  "hsl(260, 8%, 14%)",
        "stats-bg":     "hsl(225, 33%, 95%)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "shorten-desktop": "url('/images/bg-shorten-desktop.svg')",
        "shorten-mobile":  "url('/images/bg-shorten-mobile.svg')",
        "boost-desktop":   "url('/images/bg-boost-desktop.svg')",
        "boost-mobile":    "url('/images/bg-boost-mobile.svg')",
      },
    },
  },
  plugins: [],
};