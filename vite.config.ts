import { defineConfig } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  assetsInclude: ['**/*.svg', '**/*.csv'],

  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@mui/')) return 'vendor-mui'
          if (id.includes('node_modules/motion/')) return 'vendor-motion'
          if (id.includes('node_modules/react-slick/') || id.includes('node_modules/slick-carousel/')) return 'vendor-carousel'
          if (id.includes('node_modules/recharts/')) return 'vendor-charts'
          if (id.includes('@radix-ui/')) return 'vendor-radix'
          if (id.includes('node_modules/lucide-react/')) return 'vendor-icons'
          if (id.includes('node_modules/i18next/') || id.includes('node_modules/react-i18next/')) return 'vendor-i18n'
          if (id.includes('node_modules/react-router/')) return 'vendor-router'
          if (id.includes('node_modules/react-helmet-async/')) return 'vendor-helmet'
          if (id.includes('node_modules/@emotion/')) return 'vendor-emotion'
        },
      },
    },
  },
})
