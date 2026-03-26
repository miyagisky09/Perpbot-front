import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    screens: {
      sm: '480px', // Small phones (iPhone SE, Galaxy A series)
      // sm: '640px', // Standard phones
      md: '870px', // Tablets
      // lg: '1024px', // Laptops
      xl: '1440px', // Larger desktops
      // '2xl': '2560px', // Very large desktops
      // '4xl': '3840px', // 4K monitors (optional, future-proof)
    },
    colors: {
      "white": "#fff",
      "black": "#000",
    },
    extend: {
      fontFamily: {
        main: ['Inter', 'ui-sans-serif', 'system-ui'],
        btn: ['Inter', 'ui-sans-serif', 'system-ui'],
        outfit: ['Outfit', 'ui-sans-serif', 'system-ui'],
        poppins: ['Poppins', 'ui-sans-serif', 'system-ui']
      },
      backgroundImage: {
        'radial': 'radial-gradient(circle at center, #1F2532, #2E6A71)',
        'linear-degree': 'linear-gradient(22deg, transparent 0%, #4669793b 50%, #00000021 100%)',
      },
      height: {
        'fill-available': '-webkit-fill-available',
      },
    },
  },
  plugins: [],
}

export default config
