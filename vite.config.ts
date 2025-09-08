import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // 🚀 Tự động mở browser khi chạy npm run dev
    port: 5173  // có thể đổi port nếu muốn
  }
})
