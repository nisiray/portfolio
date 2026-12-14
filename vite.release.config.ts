import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { preparedEffects } from './scripts/prepared.ts'
import { readReleaseInput } from './scripts/release-input.ts'
import { publicOrigin, releaseMetadata } from './scripts/release-metadata.ts'

export default defineConfig(({ command, isPreview }) => {
  if (command !== 'build' && !isPreview) throw Error('Use npm run dev for private development')
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production')
    throw Error('Public release inputs are reserved for the authorized production environment')
  const { assets, animations, notices, channels, fontPath } = readReleaseInput()
  const origin = publicOrigin(process.env.PORTFOLIO_ORIGIN)
  const hasSharingImage = assets.has('social/portfolio.png')
  const favicon = assets.get('favicon.svg')
  const cv = 'cv/Nisira-Koswatta-CV.pdf'
  const published = { media: [...assets.keys()].filter(file => file.startsWith('media/')).map(file => '/' + file),
    channels, cv: assets.has(cv) ? '/' + cv : null }
  const release = new Map<string, string | Buffer>(assets)
  release.set('credits.txt', notices)
  release.set('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  release.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`)
  return {
    root: 'src', publicDir: false, envDir: false, appType: 'mpa',
    define: { __PORTFOLIO_RELEASE__: 'true', __PORTFOLIO_PUBLIC__: JSON.stringify(published) },
    resolve: { dedupe: ['react', 'react-dom'] },
    build: { outDir: '../dist', emptyOutDir: true, sourcemap: false,
      rolldownOptions: { external: ['/' + fontPath] } },
    preview: { host: '127.0.0.1', strictPort: true, cors: false },
    plugins: [preparedEffects(animations), react(), {
      name: 'cleared-portfolio-release',
      transformIndexHtml(html) {
        const action = readFileSync('src/components/ProjectButton.tsx', 'utf8').match(/^\/\*!([\s\S]*?)\*\//)?.[1]
        const close = readFileSync('src/styles/details.css', 'utf8').match(/\/\*!([\s\S]*?)\*\//)?.[1]
        if (!action?.includes('Copyright (c) satyamchaudharydev') || !close?.includes('Copyright (c) brissmyr'))
          throw Error('Missing project interface licence notice')
        return releaseMetadata(html, origin, hasSharingImage, favicon, channels)
          .replace('</head>', `<!--${action}-->\n<!--${close}-->\n<!--${notices}-->\n  </head>`)
      },
      generateBundle(_, bundle) {
        for (const [file, output] of Object.entries(bundle)) {
          if (file !== 'index.html' && !/^assets\/[\w-]+\.(js|css)$/.test(file))
            throw Error('Unexpected release output: ' + file)
          const contents = output.type === 'chunk' ? output.code : output.source.toString()
          if (/\/local\/|review-only|asset-manifest|production-ready|Design References|images\.unsplash\.com|BEGIN .*PRIVATE KEY/i.test(contents))
            throw Error('Private reference in release output: ' + file)
        }
        for (const [fileName, source] of release) this.emitFile({ type: 'asset', fileName, source })
      }
    }]
  }
})
