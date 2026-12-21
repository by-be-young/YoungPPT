import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {pwaServiceWorker} from './scripts/pwa.js'
export default defineConfig({plugins:[vue(),pwaServiceWorker()],base:'./'})