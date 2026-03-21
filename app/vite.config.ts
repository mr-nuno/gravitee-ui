import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@components': resolve(__dirname, './src/components'),
      '@hooks': resolve(__dirname, './src/hooks'),
      '@pages': resolve(__dirname, './src/pages'),
      '@services': resolve(__dirname, './src/services'),
      '@types': resolve(__dirname, './src/types'),
      '@theme': resolve(__dirname, './src/theme'),
      '@router': resolve(__dirname, './src/router'),
      '@store': resolve(__dirname, './src/store'),
    },
  },
  server: {
    proxy: {
      // Set DEV_APIM_URL in a local .env file or shell to point at your Gravitee instance.
      // Example: DEV_APIM_URL=https://apim.example.com
      '/portal': {
        target: process.env['DEV_APIM_URL'] ?? 'https://apim.example.com',
        changeOrigin: true,
        secure: false,
      },
      '/management': {
        target: process.env['DEV_APIM_URL'] ?? 'https://apim.example.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
