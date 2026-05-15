import { defineConfig } from 'vite'

export default defineConfig({
  // Set by the deploy workflow to /repo-name/ for GitHub Pages; empty in dev
  base: process.env['VITE_BASE_PATH'] ?? '/',
})
