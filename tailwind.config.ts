import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'ph-black': '#000000',
        'ph-dark': '#1a1a1a',
        'ph-darker': '#0f0f0f',
        'ph-orange': '#FF9900',
        'ph-orange-hover': '#ff7a00',
        'ph-orange-light': '#ffa726',
        'ph-white': '#ffffff',
        'ph-gray': '#666666',
        'ph-gray-light': '#999999',
        'ph-gray-dark': '#333333',
        'ph-red': '#ff4444',
        'ph-green': '#4caf50',
      },
      fontFamily: {
        'inter': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
        'extrabold': '800',
      },
      borderRadius: {
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'ph-sm': '0 1px 3px rgba(0, 0, 0, 0.12)',
        'ph-md': '0 4px 6px rgba(0, 0, 0, 0.15)',
        'ph-lg': '0 10px 25px rgba(0, 0, 0, 0.25)',
        'ph-xl': '0 20px 40px rgba(0, 0, 0, 0.35)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease',
        'slide-in-up': 'slideInUp 0.6s ease',
        'slide-in-right': 'slideInRight 0.3s ease',
        'spin': 'spin 1s linear infinite',
        'pulse': 'pulse 2s ease-in-out infinite',
        'loading': 'loading 1.5s infinite',
        'spin-reverse': 'spin-reverse 1s linear infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'shimmer-button': 'shimmerButton 2s ease-in-out infinite',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInUp: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        loading: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        shimmerButton: {
          '0%': { transform: 'translateX(-200%) skewX(-12deg)' },
          '50%': { transform: 'translateX(200%) skewX(-12deg)' },
          '100%': { transform: 'translateX(-200%) skewX(-12deg)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      transitionDuration: {
        'fast': '0.15s',
        'normal': '0.3s',
        'slow': '0.5s',
      },
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
        'notification': '1080',
      },
      backdropBlur: {
        'xs': '2px',
      },
      gridTemplateColumns: {
        'auto-fill-300': 'repeat(auto-fill, minmax(300px, 1fr))',
        'auto-fill-280': 'repeat(auto-fill, minmax(280px, 1fr))',
        'auto-fill-250': 'repeat(auto-fill, minmax(250px, 1fr))',
      },
    },
  },
  plugins: [
    function({ addUtilities }: any) {
      const newUtilities = {
        '.text-shadow': {
          'text-shadow': '0 0 10px rgba(255, 144, 0, 0.3)',
        },
        '.text-shadow-lg': {
          'text-shadow': '0 0 20px rgba(255, 144, 0, 0.5)',
        },
        '.text-shadow-xl': {
          'text-shadow': '0 0 30px rgba(255, 144, 0, 0.7)',
        },
        '.filter-glow': {
          'filter': 'drop-shadow(0 0 10px var(--ph-orange))',
        },
        '.filter-glow-lg': {
          'filter': 'drop-shadow(0 0 20px var(--ph-orange))',
        },
        '.filter-glow-xl': {
          'filter': 'drop-shadow(0 0 30px var(--ph-orange))',
        },
        '.gradient-ph': {
          'background': 'linear-gradient(135deg, var(--ph-orange) 0%, var(--ph-orange-hover) 100%)',
        },
        '.gradient-ph-hover': {
          'background': 'linear-gradient(135deg, var(--ph-orange-hover) 0%, var(--ph-orange-light) 100%)',
        },
        '.gradient-dark': {
          'background': 'linear-gradient(145deg, var(--ph-dark) 0%, var(--ph-gray-dark) 100%)',
        },
        '.gradient-black': {
          'background': 'linear-gradient(135deg, var(--ph-black) 0%, var(--ph-darker) 100%)',
        },
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
        '.contain-layout': {
          'contain': 'layout',
        },
        '.contain-style': {
          'contain': 'style',
        },
        '.contain-paint': {
          'contain': 'paint',
        },
        '.will-change-transform': {
          'will-change': 'transform',
        },
        '.gradient-animated': {
          'background': 'linear-gradient(45deg, #ff3366, #ff6b6b, #4834d4, #686de0)',
          'WebkitBackgroundClip': 'text',
          'backgroundClip': 'text',
          'WebkitTextFillColor': 'transparent',
          'backgroundSize': '300%',
          'letterSpacing': '-0.5px',
          'animation': 'gradient 8s linear infinite',
        },
      }
      addUtilities(newUtilities)
    }
  ],
};

export default config; 