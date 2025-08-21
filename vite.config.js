import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production';
  const isDevelopment = mode === 'development';

  return {
    plugins: [react()],

    // Base configuration
    base: '/',

    // Server configuration
    server: {
      port: process.env.PORT || 3005,
      host: process.env.HOST || 'localhost',
      open: isDevelopment,
      cors: true,
      hmr: {
        overlay: isDevelopment,
      },
    },

    // Build configuration
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: isDevelopment,
      minify: isProduction ? 'terser' : false,
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
        },
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            ui: ['framer-motion', 'lucide-react'],
            analytics: ['react-hot-toast'],
          },
          chunkFileNames: isProduction ? 'assets/[name]-[hash].js' : 'assets/[name].js',
          assetFileNames: isProduction ? 'assets/[name]-[hash].[ext]' : 'assets/[name].[ext]',
        },
      },
      terserOptions: isProduction
        ? {
            compress: {
              drop_console: true,
              drop_debugger: true,
            },
          }
        : undefined,
    },

    // Environment variables
    define: {
      __APP_DOMAIN__: JSON.stringify('suggestlyg4plus.io'),
      __APP_VERSION__: JSON.stringify('3.0.0'),
      __ENVIRONMENT__: JSON.stringify(mode),
    },

    // Resolve configuration
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
        '@components': resolve(__dirname, 'src/components'),
        '@services': resolve(__dirname, 'src/services'),
        '@hooks': resolve(__dirname, 'src/hooks'),
        '@utils': resolve(__dirname, 'src/utils'),
        '@config': resolve(__dirname, 'src/config'),
      },
    },

    // CSS configuration
    css: {
      postcss: './postcss.config.js',
    },

    // Optimize dependencies
    optimizeDeps: {
      include: ['react', 'react-dom', 'framer-motion', 'lucide-react', 'react-hot-toast'],
      exclude: ['@types/node'],
    },

    // Performance optimizations
    esbuild: {
      drop: isProduction ? ['console', 'debugger'] : [],
    },

    // Preview configuration
    preview: {
      port: 4173,
      host: true,
      open: true,
    },
  };
});
