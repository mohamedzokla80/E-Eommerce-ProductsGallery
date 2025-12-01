// tailwind.config.js
import flowbite from "flowbite/plugin";

export default {
  darkMode: "class",
  content: [
    "./index.html", 
    "./src/**/*.{js,jsx}",
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [flowbite],
};
