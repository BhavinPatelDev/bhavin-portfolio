import type { MetadataRoute } from 'next';
import { person } from '@/lib/content';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name}, ${person.role}`,
    short_name: 'Bhavin',
    description: 'DevOps portfolio: CI/CD, infrastructure as code and cloud.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#08090d',
    theme_color: '#08090d',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
