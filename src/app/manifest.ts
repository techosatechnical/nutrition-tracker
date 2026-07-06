import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'FuelUp',
    short_name: 'FuelUp',
    description: 'Track your hydration, nutrition, and holistic health with your interactive Mascot!',
    start_url: '/',
    display: 'standalone',
    background_color: '#1e293b', // slate-800
    theme_color: '#1e293b',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
