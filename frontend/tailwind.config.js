/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9', // Sky Blue - Core Brand
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                    950: '#082f49',
                },
                dark: {
                    bg: '#0f172a',    // Slate 900 - Main BG
                    card: '#1e293b',  // Slate 800 - Card BG
                    border: '#334155',// Slate 700 - Borders
                    text: '#f8fafc',  // Slate 50 - Main Text
                    muted: '#94a3b8', // Slate 400 - Secondary Text
                },
                accent: {
                    teal: '#2dd4bf',  // Teal 400
                    purple: '#c084fc', // Purple 400
                    rose: '#fb7185',   // Rose 400
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 15px rgba(14, 165, 233, 0.3)',
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            },
            backgroundImage: {
                'gradient-dark': 'linear-gradient(to bottom right, #0f172a, #1e293b)',
            }
        },
    },
    plugins: [],
}
