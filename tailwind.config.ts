import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        primary: 'hsl(43, 96%, 50%)',
        accent: 'hsl(43, 96%, 60%)',
        success: 'hsl(142, 76%, 36%)',
        danger: 'hsl(0, 78%, 63%)',
        warning: 'hsl(40, 95%, 55%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        'xxl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(43, 96%, 50%, 0.12)',
        'elevated': '0 4px 16px hsla(240, 10%, 4%, 0.5)',
        'inset': 'inset 0 2px 4px rgba(0,0,0,0.1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'moderated': '400ms',
        'slow': '600ms',
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
};

export default config;
