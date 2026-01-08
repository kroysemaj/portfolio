import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ===========================================
      // 8pt Spatial Grid System
      // ===========================================
      spacing: {
        '0': '0',
        '0.5': '2px',    // 0.125rem
        '1': '4px',      // 0.25rem
        '1.5': '6px',    // 0.375rem
        '2': '8px',      // 0.5rem
        '2.5': '10px',   // 0.625rem
        '3': '12px',     // 0.75rem
        '3.5': '14px',   // 0.875rem
        '4': '16px',     // 1rem
        '5': '20px',     // 1.25rem
        '6': '24px',     // 1.5rem
        '7': '28px',     // 1.75rem
        '8': '32px',     // 2rem
        '9': '36px',     // 2.25rem
        '10': '40px',    // 2.5rem
        '11': '44px',    // 2.75rem
        '12': '48px',    // 3rem
        '14': '56px',    // 3.5rem
        '16': '64px',    // 4rem
        '20': '80px',    // 5rem
        '24': '96px',    // 6rem
        '28': '112px',   // 7rem
        '32': '128px',   // 8rem
        '36': '144px',   // 9rem
        '40': '160px',   // 10rem
        '44': '176px',   // 11rem
        '48': '192px',   // 12rem
        '52': '208px',   // 13rem
        '56': '224px',   // 14rem
        '60': '240px',   // 15rem
        '64': '256px',   // 16rem
        '72': '288px',   // 18rem
        '80': '320px',   // 20rem
        '96': '384px',   // 24rem
      },

      // ===========================================
      // HIG-Inspired Typography Scale
      // ===========================================
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'SF Pro Display',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'SF Mono',
          'Monaco',
          'Inconsolata',
          'Fira Code',
          'Fira Mono',
          'Droid Sans Mono',
          'Consolas',
          'monospace',
        ],
      },
      fontSize: {
        'xs': ['13px', { lineHeight: '18px', letterSpacing: '-0.08px' }],
        'sm': ['15px', { lineHeight: '20px', letterSpacing: '-0.24px' }],
        'base': ['17px', { lineHeight: '26px', letterSpacing: '-0.43px' }],
        'lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.45px' }],
        'xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.5px' }],
        '2xl': ['28px', { lineHeight: '36px', letterSpacing: '-0.55px' }],
        '3xl': ['34px', { lineHeight: '42px', letterSpacing: '-0.6px' }],
        '4xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.8px' }],
        '5xl': ['60px', { lineHeight: '68px', letterSpacing: '-1px' }],
        '6xl': ['72px', { lineHeight: '80px', letterSpacing: '-1.2px' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },

      // ===========================================
      // Semantic Color System
      // CSS variables allow light/dark mode switching
      // ===========================================
      colors: {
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
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
      },

      // ===========================================
      // Shadow/Elevation Scale
      // ===========================================
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        'none': 'none',
      },

      // ===========================================
      // Border Radius Scale
      // ===========================================
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        'full': '9999px',
      },

      // ===========================================
      // Animation Timing
      // ===========================================
      transitionDuration: {
        'fast': '150ms',
        'DEFAULT': '200ms',
        'slow': '300ms',
        'slower': '500ms',
      },
      transitionTimingFunction: {
        'DEFAULT': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'in': 'cubic-bezier(0.4, 0, 1, 1)',
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },

      // ===========================================
      // Keyframe Animations
      // ===========================================
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-in-from-top': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { transform: 'scale(0.95)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        'slide-in-from-top': 'slide-in-from-top 0.3s ease-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.3s ease-out',
        'slide-in-from-left': 'slide-in-from-left 0.3s ease-out',
        'slide-in-from-right': 'slide-in-from-right 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        'spin': 'spin 1s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },

      // ===========================================
      // Container
      // ===========================================
      container: {
        center: true,
        padding: '16px',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
