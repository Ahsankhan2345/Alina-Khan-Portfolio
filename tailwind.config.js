/** @type {import('tailwindcss').Config} */
export default {
content: [
"./index.html",
"./src/**/*.{js,ts,jsx,tsx}",
],
theme: {
extend: {
colors: {
primary: "#0f172a", // navy blue
secondary: "#1e293b", // slate
accent: "#4f46e5", // indigo
muted: "#94a3b8", // grayish
}
},
},
plugins: [],
};