import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // React core
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Three.js ecosystem (самый тяжёлый)
          'vendor-three': ['three'],
          // R3F/Drei — отдельно от three для параллельной загрузки
          'vendor-r3f': ['@react-three/fiber', '@react-three/drei'],
          // UI libs
          'vendor-ui': ['framer-motion', 'lucide-react'],
          // i18n
          'vendor-i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
        },
      },
    },
  },
})
