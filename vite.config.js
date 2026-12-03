import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          'arcoblue-6': '#155bd4'
        },
        javascriptEnabled: true
      }
    }
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'arco', test: /node_modules[\\/]@arco-design[\\/]/ }]
        }
      }
    }
  },
  plugins: [vue()]
})
