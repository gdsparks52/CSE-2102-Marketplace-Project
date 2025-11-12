import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
      watch: {
    usePolling: true,
    },
      host: true, // Allows access from outside the container
      port: 5173, // Consistent port for development
      strictPort: true, // Ensures Vite fails if port is unavailable
},
});