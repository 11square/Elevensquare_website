import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// CORS-compliant headers applied to dev & preview servers.
// For production, configure equivalent headers at your host
// (see public/_headers for Netlify and vercel.json for Vercel).
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
  'Cross-Origin-Resource-Policy': 'cross-origin',
  'Vary': 'Origin',
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    cors: {
      origin: '*',
      methods: ['GET', 'HEAD', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 86400,
    },
    headers: corsHeaders,
  },
  preview: {
    cors: {
      origin: '*',
      methods: ['GET', 'HEAD', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 86400,
    },
    headers: corsHeaders,
  },
})
