/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config'
import fs from 'fs'
import path from 'path'
import type { Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

/**
 * Les exports Figma Make transforment parfois les fichiers Cloudflare sans
 * extension (`_headers`, `_redirects`) en dossiers contenant `main.tsx`.
 * Wrangler et Cloudflare Pages attendent des fichiers : un dossier à ces
 * emplacements fait échouer le déploiement avec `EISDIR`.
 */
const CLOUDFLARE_RESERVED_FILES = ['_headers', '_redirects']

function removeInvalidCloudflareDirectories(baseDirectory: string) {
  for (const name of CLOUDFLARE_RESERVED_FILES) {
    const target = path.resolve(baseDirectory, name)
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      fs.rmSync(target, { recursive: true, force: true })
    }
  }
}

/**
 * Résolution des imports `figma:asset/<fichier>` hors de Figma Make
 * (build Cloudflare, développement local).
 *
 * 1. Si l'image existe dans `src/assets/`, elle est utilisée (format de l'export Figma Make).
 * 2. Dans Figma Make, la plateforme résout elle-même les images manquantes.
 * 3. Ailleurs, une image manquante est remplacée par un visuel neutre IPPOO
 *    et signalée dans les logs du build, au lieu de faire échouer le déploiement.
 */
function figmaAssetResolver(): Plugin {
  const PREFIX = 'figma:asset/'
  const MISSING = '\0figma-asset-missing:'
  const insideFigmaMake = Boolean(process.env.FIGMA_FILE_ID || process.env.FIGMA_PROCESS_ROLE)
  const missing = new Set<string>()
  const placeholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#F5F0EB"/>' +
        '<rect x="24" y="24" width="752" height="952" fill="none" stroke="#1A1A1A" stroke-opacity=".08"/>' +
        '<text x="400" y="510" text-anchor="middle" font-family="Georgia,serif" font-size="34" letter-spacing="12" fill="#6B6355" fill-opacity=".55">IPPOO</text></svg>',
    )

  return {
    name: 'figma-asset-resolver',
    enforce: 'pre',
    resolveId(id) {
      if (!id.startsWith(PREFIX)) return null
      const filename = id.slice(PREFIX.length)
      const local = path.resolve(__dirname, 'src/assets', filename)
      if (fs.existsSync(local)) return local
      if (insideFigmaMake) return null
      missing.add(filename)
      return MISSING + filename
    },
    load(id) {
      if (id.startsWith(MISSING)) return `export default ${JSON.stringify(placeholder)}`
      return null
    },
    buildEnd() {
      if (missing.size === 0) return
      this.warn(
        `${missing.size} image(s) Figma absente(s) de src/assets/ — remplacée(s) par un visuel neutre :\n  ` +
          [...missing].join('\n  ') +
          '\nExportez le code depuis Figma Make et copiez ces fichiers dans src/assets/.',
      )
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    {
      name: 'cloudflare-headers',
      apply: 'build',
      config() {
        // Nettoyage avant la copie de `public/` vers `dist/`.
        // Le routage SPA est assuré par `wrangler.jsonc`
        // (`not_found_handling: single-page-application`) : aucun `_redirects` n'est nécessaire.
        removeInvalidCloudflareDirectories(path.resolve(__dirname, 'public'))
      },
      generateBundle() {
        // Keep the source as .txt so Make exports don't turn _headers into a directory.
        this.emitFile({
          type: 'asset',
          fileName: '_headers',
          source: fs.readFileSync(path.resolve(__dirname, 'cloudflare-headers.txt'), 'utf8'),
        })
      },
      closeBundle() {
        // Filet de sécurité : aucun dossier ne doit subsister à ces emplacements dans `dist/`.
        removeInvalidCloudflareDirectories(path.resolve(__dirname, 'dist'))
      },
    },
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  assetsInclude: ['**/*.svg', '**/*.csv'],

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
