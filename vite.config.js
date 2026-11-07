import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Heavy libraries get their own chunks so the first paint stays fast.
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/three/') || id.includes('three-stdlib') || id.includes('@react-three')) return 'three-vendor'
          if (id.includes('recharts') || id.includes('/d3-') || id.includes('victory-vendor')) return 'charts'
          if (id.includes('framer-motion')) return 'motion'
          return undefined
        },
      },
    },
  },
})
