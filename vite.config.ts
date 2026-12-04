import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/FinanceFlow/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) =>
          assetInfo.names.includes('financeflow-dashboard.png')
            ? 'og-image.png'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
