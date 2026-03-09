import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: "#2B221C",
        crema: "#F6EEE5",
        oat: "#E9DCCB",
        graphite: "#111111",
        caramel: "#A46F3D",
        mist: "#e9e6e2"
      },
      boxShadow: {
        soft: "0 10px 40px rgba(27, 20, 14, 0.12)",
        luxe: "0 24px 60px rgba(15, 12, 9, 0.26)"
      },
      fontFamily: {
        heading: ["Cormorant Garamond", "serif"],
        body: ["Manrope", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
