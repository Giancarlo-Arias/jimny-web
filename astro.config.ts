import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/poppins-400.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/poppins-500.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/poppins-600.woff2'] },
          { weight: 700, style: 'normal', src: ['./src/assets/fonts/poppins-700.woff2'] },
          { weight: 800, style: 'normal', src: ['./src/assets/fonts/poppins-800.woff2'] },
        ],
      },
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
