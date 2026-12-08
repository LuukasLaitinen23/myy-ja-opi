import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
import {resolve} from 'path';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    // Ota käyttöön vain, jos Nginxin root-polku osoittaa kansioon client/build:
    // outDir: 'build',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        login: resolve(import.meta.dirname, 'login.html'),
        register: resolve(import.meta.dirname, 'register.html'),
        product: resolve(import.meta.dirname, 'product.html'),
        upload: resolve(import.meta.dirname, 'upload.html'),
        user: resolve(import.meta.dirname, 'user.html'),
        edit_product: resolve(import.meta.dirname, 'edit_product.html'),
        edit_user: resolve(import.meta.dirname, 'edit_user.html'),
      },
    },
  },
});
