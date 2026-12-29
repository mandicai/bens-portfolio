import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, normalizePath, type Plugin } from 'vite'
import { parse } from 'yaml'

const contentFile = normalizePath(fileURLToPath(new URL('./content.yaml', import.meta.url)))

function parseContent(source: string): unknown {
  try {
    return parse(source)
  } catch (err) {
    throw new Error(`content.yaml has a formatting mistake: ${(err as Error).message}`)
  }
}

/**
 * Loads the website text from content.yaml, both for `import` in TypeScript and
 * for {{dotted.path}} placeholders in index.html. Mistakes stop the build, so a
 * typo can't take down the live site.
 */
function siteContent(): Plugin {
  return {
    name: 'site-content',
    transform(code, id) {
      if (id !== contentFile) return
      return { code: `export default ${JSON.stringify(parseContent(code))}`, map: null }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const content = parseContent(readFileSync(contentFile, 'utf8'))
        return html.replace(/\{\{([\w.]+)\}\}/g, (_, path: string) => {
          const value = path.split('.').reduce<any>((node, key) => node?.[key], content)
          if (value === undefined) throw new Error(`content.yaml is missing "${path}"`)
          return String(value ?? '')
            .trim()
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
        })
      },
    },
    handleHotUpdate({ file, server }) {
      if (file !== contentFile) return
      server.moduleGraph.invalidateAll()
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}

export default defineConfig({
  plugins: [siteContent()],
  // Set by the deploy workflow to /repo-name/ for GitHub Pages; empty in dev
  base: process.env['VITE_BASE_PATH'] ?? '/',
})
