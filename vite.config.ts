import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

const basePath = '/';
const port = 8080;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: basePath,
  resolve: {
    alias: {
      "react-native": "react-native-web",
    }
  },
  server: {
    host: '0.0.0.0',
    port,
    strictPort: true,
    allowedHosts: ['.cblab.app'],
    watch: {
      usePolling: true,
      interval: 100,
    },
  }
})
