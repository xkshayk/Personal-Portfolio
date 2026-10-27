/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Archivo', 'system-ui', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            // Colours are CSS variables (see index.css) so the palette lives in one place
            colors: {
                paper: 'rgb(var(--paper) / <alpha-value>)',
                surface: 'rgb(var(--surface) / <alpha-value>)',
                ink: 'rgb(var(--ink) / <alpha-value>)',
                body: 'rgb(var(--body) / <alpha-value>)',
                muted: 'rgb(var(--muted) / <alpha-value>)',
                rule: 'rgb(var(--rule) / <alpha-value>)',
                accent: 'rgb(var(--accent) / <alpha-value>)',
                signal: 'rgb(var(--signal) / <alpha-value>)',
                glow: 'rgb(var(--glow) / <alpha-value>)',
            },
            maxWidth: {
                page: '70rem',
            },
        },
    },
    plugins: [],
}
