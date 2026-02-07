import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red: "#ff5a5f66",
        "red-600": "#ff5a5fcc",
        blue: "#7ebdc266",
        "blue-600": "#7ebdc2cc",
        green: "#56c18c66",
        "green-600": "#56c18ccc",
        dark: "#262726",
        light: "#ADD8E6",
        pink: "rgb(194, 151, 184)",
        "grey-solid": "#706c61",
        grayModal: "rgb(112, 108, 97)",
      },
    },
  },
  plugins: [],
};
export default config;
