/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',  // 👉 Quan trọng: thêm dòng này
    globals: true,          // Cho phép dùng describe, it, expect mà không cần import riêng
    setupFiles: './src/setupTests.js', // (tùy chọn) nếu bạn có file setup
  },
})
