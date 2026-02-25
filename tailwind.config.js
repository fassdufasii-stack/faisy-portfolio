/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                border: "var(--border-color)",
                background: "var(--bg-color)",
                foreground: "var(--text-color)",
                primary: {
                    DEFAULT: "var(--primary-color)",
                    hover: "var(--primary-hover)",
                },
                secondary: "var(--secondary-color)",
                card: "var(--card-bg)",
                accent: "var(--accent-color)",
            },
            fontFamily: {
                pixel: ["'Press Start 2P'", "cursive"],
                mono: ["VT323", "monospace"],
            },
            keyframes: {
                floating: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                typing: {
                    from: { width: '0' },
                    to: { width: '100%' },
                },
                scan: {
                    '0%': { top: '-100px' },
                    '100%': { top: '100vh' },
                },
            },
            animation: {
                floating: 'floating 3s ease-in-out infinite',
                typing: 'typing 3.5s steps(40, end)',
                scan: 'scan 8s linear infinite',
            },
        },
    },
    plugins: [],
}
