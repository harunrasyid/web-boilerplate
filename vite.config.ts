/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/core/tests/setup.ts',
    css: true,
    env: {
      VITE_API_BASE_URL: 'http://localhost:8080',
      VITE_API_PREFIX: '/api/v1',
    },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
    },
  },
})
