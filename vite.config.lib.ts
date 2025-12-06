import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';

// Note: Install vite-plugin-dts for TypeScript declarations
// npm install -D vite-plugin-dts

export default defineConfig({
  plugins: [
    react(),
    // Uncomment after installing vite-plugin-dts:
    // dts({ insertTypesEntry: true, include: ['src/lib/text-editor/**/*'] }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'index.ts'),
      name: 'IndoUITextEditor',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
        },
        assetFileNames: 'styles.css',
      },
    },
    cssCodeSplit: true,
    sourcemap: true,
    outDir: 'dist',
  },
});
