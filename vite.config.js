import {defineConfig} from 'vite'
export default defineConfig({
 server:{host:'127.0.0.1',watch:{ignored:['**/.pnpm-store/**','**/original/**','**/tests/*.{jpg,png,pdf,svg,json}','**/*.zip']}},
 optimizeDeps:{include:['three-gpu-pathtracer','jspdf','svg2pdf.js']},
 build:{chunkSizeWarningLimit:850}
})
