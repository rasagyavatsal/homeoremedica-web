import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

interface RouteMeta {
  route: string
  title: string
  description: string
  canonical: string
}

const EXTRA_ROUTES: RouteMeta[] = [
  {
    route: 'privacy',
    title: 'Privacy Policy · HomeoRemedica',
    description: 'Privacy Policy for HomeoRemedica.',
    canonical: 'https://homeoremedica.com/privacy',
  },
  {
    route: 'terms',
    title: 'Terms of Use · HomeoRemedica',
    description: 'Terms of Use for HomeoRemedica.',
    canonical: 'https://homeoremedica.com/terms',
  },
]

function routeHtmlPlugin(): Plugin {
  return {
    name: 'homeoremedica-route-html',
    closeBundle() {
      const distDir = path.resolve(rootDir, 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const template = fs.readFileSync(indexPath, 'utf8')

      for (const meta of EXTRA_ROUTES) {
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${meta.description}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${meta.title}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${meta.description}" />`,
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${meta.canonical}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${meta.canonical}" />`,
          )

        const outDir = path.join(distDir, meta.route)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), routeHtmlPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, 'src'),
    },
  },
})
