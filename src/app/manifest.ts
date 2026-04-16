import type { MetadataRoute } from 'next';
import { COLORS } from '@/constants';

const manifest = (): MetadataRoute.Manifest => {
  return {
    name: 'Labs Liva',
    short_name: 'Labs Liva',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    theme_color: COLORS.surface.dark,
    background_color: COLORS.surface.page,
    display: 'standalone',
  };
};

export default manifest;
