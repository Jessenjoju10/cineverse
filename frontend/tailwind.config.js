/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            // --- NEW THEME: Cinematic Crimson & Charcoal ---
            colors: {
                'brand-dark': '#1F1F1F',         // A deep, rich charcoal
                'brand-light-dark': '#2E2E2E',   // A slightly lighter charcoal for cards
                'brand-green': '#D00000',        // A bold, cinematic crimson red
                'brand-light-gray': '#E0E0E0',   // A clean, light gray for text
            }
        },
    },
    plugins: [],
}