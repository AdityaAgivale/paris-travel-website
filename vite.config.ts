import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

function copyPlaneWindow(): Plugin {
  return {
    name: 'copy-plane-window',
    closeBundle() {
      const src = resolve(process.cwd(), 'Plane window')
      const dest = resolve(process.cwd(), 'dist', 'Plane window')
      if (existsSync(src)) {
        cpSync(src, dest, { recursive: true })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), copyPlaneWindow()],
})
