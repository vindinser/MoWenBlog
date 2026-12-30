import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  // loadEnv 读取 .env 文件（process.env 读不到 .env 文件，必须用 loadEnv）
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    },
    server: {
      host: '0.0.0.0',
      port: 8091,
      hmr: {
        protocol: 'ws',
        host: 'localhost',
        port: 8091
      },
      proxy: {
        '/api': {
          target: env.VITE_API_TARGET || 'http://localhost:9528',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          manualChunks: {
            'element-plus': ['element-plus', '@element-plus/icons-vue'],
            'vendor': ['vue', 'vue-router', 'pinia', 'axios']
          }
        }
      }
    }
  };
});
