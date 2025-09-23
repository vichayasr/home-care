/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.erb",
    "./node_modules/daisyui/dist/**/*.js", // purge DaisyUI
  ],
  theme: {
    extend: {},             //custom font, color, spacing
  },
  plugins: [
    require("daisyui"),     //DaisyUI plugin
  ],
  daisyui: {
    themes: ["light"]
  },
}
