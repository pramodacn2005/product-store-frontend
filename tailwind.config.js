   /** @type {import('tailwindcss').Config} */
   module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#22c55e',
                dark: '#1C1C1C',
                lightGray: '#F5F5F5',
                secondary: '#0f172a',
                accent: '#facc15',
                muted: '#64748b',
                background: '#f8fafc',
            },
            fontFamily: {
                heading: ['Poppins', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}