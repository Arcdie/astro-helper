import path from 'path';
import { fileURLToPath } from 'url'
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [react()],
    server: {
      port: parseInt(env.VITE_APP_PORT, 10),
    },
    resolve: {
      alias: {
        src: path.resolve(__dirname, './src')
      },
      extensions: ['.tsx', '.ts', '.js', '.jsx', '.json', '.svg?react']
    }
  };
});
