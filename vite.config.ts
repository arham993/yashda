import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/yashda/' : '/',
  plugins: [react(), ...(mode === 'singlefile' ? [viteSingleFile()] : [])],
  define: { __HASH_ROUTER__: JSON.stringify(mode === 'singlefile') },
  build: mode === 'singlefile' ? { outDir: 'dist-preview', assetsInlineLimit: 100000000 } : {},
}))
