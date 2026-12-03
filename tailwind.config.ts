import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    earth: {50:"#faf7f2",100:"#f3ece1",200:"#e5d8c3",300:"#d3bd9c",400:"#b8946a",500:"#9c7448",600:"#7d5c38",700:"#64472d",800:"#4a3522",900:"#33251a"},
    ink: "#2b2620"
  } } },
  plugins: []
};
export default config;
