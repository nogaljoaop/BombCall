/** @type {import('tailwindcss').Config} */
// Sem extensões: o legado usava o Tailwind do CDN sem configuração (a fonte vem do CSS migrado).
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
