import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
<img
  src={${import.meta.env.BASE_URL}images/iphone.jpg}
  alt="iphone"
/>
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base:'/Electronics-Store/',
})
