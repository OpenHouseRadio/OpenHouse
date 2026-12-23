/** @type {import('tailwindcss').Config} */
// CHRISTMAS PALETTE — set to false after Christmas to revert the colours
// (also flip CHRISTMAS in src/lib/theme.js for the decorations).
const CHRISTMAS = true;

module.exports = {
    darkMode: ["class"],
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                paper: '#FDF8EF',
                surface: '#F5EEDF',
                ink: '#1C1C1A',
                inksoft: '#6B6A66',
                sage: CHRISTMAS ? '#BE4436' : '#C67656',
                sagedeep: CHRISTMAS ? '#A83727' : '#A85D40',
                line: '#EAE2D2',
                coal: CHRISTMAS ? '#1E3327' : '#252523',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
            },
            fontFamily: {
                display: ['Outfit', 'sans-serif'],
                body: ['Manrope', 'sans-serif'],
                serifaccent: ['Newsreader', 'serif'],
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                marquee: {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-50%)' }
                },
                eq: {
                    '0%, 100%': { transform: 'scaleY(0.25)' },
                    '50%': { transform: 'scaleY(1)' }
                },
                pulse_dot: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.35' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                marquee: 'marquee 46s linear infinite',
                eq: 'eq 1s ease-in-out infinite',
                'pulse-dot': 'pulse_dot 1.6s ease-in-out infinite'
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
