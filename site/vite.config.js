import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins:[react()],
  base:'./',
  build:{outDir:'../docs', emptyOutDir:false, chunkSizeWarningLimit:1200, assetsInlineLimit:1000000}
});
