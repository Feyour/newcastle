/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dark: "#191919",   // фон
                light: "#FFFFFF",  // белый
                grayText: "#9ca3af", // серые подписи
                accent: "#c6a15b", // золотистый акцент (пример)
            },
        },
    },
    plugins: [],
}