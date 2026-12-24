import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2.5rem',
        xl: '3rem',
      },
      screens: {
        '2xl': '1360px',
      },
    },
    extend: {
      colors: {
        olive: {
          50: '#F3F6F0',
          100: '#E2EAD9',
          200: '#C5D5B5',
          500: '#536D3E',
          600: '#465D34',
          700: '#3E532E',
          800: '#314224',
          900: '#23301A',
        },
        forest: {
          50: '#F2F6F4',
          100: '#DCE8E2',
          200: '#B8D0C4',
          300: '#8AB09E',
          400: '#5C8A75',
          500: '#465D34',
          600: '#3E532E',
          700: '#314224',
          800: '#26361C',
          900: '#1D2915',
          950: '#151E10',
        },
        ivory: {
          DEFAULT: '#F7F3EB',
          50: '#FFFFFF',
          100: '#F7F3EB',
          200: '#EFE8DC',
          300: '#E2D8C7',
          400: '#CFC2AC',
        },
        gold: {
          DEFAULT: '#D48224',
          50: '#FDF6EC',
          100: '#FAE8CE',
          200: '#F4CE97',
          300: '#ECAE55',
          400: '#D48224',
          500: '#B86D18',
          600: '#8E6B24',
        },
        terracotta: {
          DEFAULT: '#9C3114',
          50: '#FDF3EF',
          100: '#FADFD5',
          200: '#F2BA9F',
          300: '#E58A65',
          400: '#D85226',
          500: '#B53E1A',
          600: '#9C3114',
          700: '#7C260F',
          800: '#5E1C0B',
        },
        espresso: {
          DEFAULT: '#1E1B18',
          900: '#1E1B18',
          950: '#151311',
        },
        charcoal: {
          DEFAULT: '#24221F',
          50: '#F5F4F1',
          100: '#E6E4DF',
          200: '#CCC9C2',
          300: '#A39F96',
          400: '#78746B',
          500: '#57534C',
          600: '#3D3A35',
          700: '#2B2825',
          800: '#24221F',
          900: '#171513',
        },
        earth: {
          clay: '#9C3114',
          sand: '#D9C7AD',
          ochre: '#8E6B24',
          olive: '#3E532E',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        display: ['"Oswald"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widecaps: '0.12em',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.25s ease-out',
        'accordion-up': 'accordion-up 0.25s ease-out',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
