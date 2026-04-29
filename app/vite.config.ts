import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Animation library (heavy)
          'vendor-gsap': ['gsap', 'gsap/ScrollTrigger'],
          // i18n
          'vendor-i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
          // UI primitives
          'vendor-radix': [
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-slider',
            '@radix-ui/react-switch',
            '@radix-ui/react-slot',
          ],
          // Icons
          'vendor-icons': ['lucide-react'],
        },
      },
    },
    // Reduce chunk size warning threshold
    chunkSizeWarningLimit: 400,
  },
});
