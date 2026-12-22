import { MetadataRoute } from 'next'
import { TOOL_COUNT } from '@/lib/constants'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WebToolkit Pro',
    short_name: 'WTK Pro',
    description: `${TOOL_COUNT} free developer tools that run in your browser`,
    start_url: '/',
    display: 'standalone',
    background_color: '#08090a',
    theme_color: '#08090a',
    icons: [
      { src: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
      { src: '/favicon-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
