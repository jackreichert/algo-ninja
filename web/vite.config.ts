import {resolveFeatures} from './features'
import {defineConfig} from 'vitest/config'
import {createHash} from 'node:crypto'
import {readFileSync, createReadStream, readdirSync, existsSync, copyFileSync} from 'node:fs'
import {join} from 'node:path'
import {publicAssets} from './src/ui/public-assets'

function listPublic(dir: string, prefix = ''): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const rel = prefix + entry.name
    return entry.isDirectory() ? listPublic(join(dir, entry.name), rel + '/') : [rel]
  })
}

const controller = readFileSync('src/controller.js','utf8').replaceAll('\r\n','\n')
const hash = createHash('sha256').update(controller).digest('base64')

const {profile, flags} = resolveFeatures(process.env)
let outDir = 'dist'

export default defineConfig({
  define: {
    __LOCAL_PROFILE__: JSON.stringify(profile === 'local'),
    ...Object.fromEntries(Object.entries(flags).map(([key, value]) => ['__FLAGS__.' + key, JSON.stringify(value)])),
  },
  base: '/algo-dojo/',
  worker: {format: 'es'},
  // The exercise file lives beside the course, outside this package root.
  server: {fs: {allow: ['.', '..']}},
  build: {
    // Build design is a dynamic import. Leave that chunk out of the entry preload.
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter(dep => !dep.includes('studio-canvas'))
      },
    },
    rollupOptions: {
      output: {
        // Keep the course reusable when a UI-only release changes the entry hash.
        manualChunks(id) {
          if (id.endsWith('/src/generated.json')) return 'course'
        },
        chunkFileNames(chunk) {
          const facade = chunk.facadeModuleId?.replaceAll('\\', '/') ?? ''
          if (facade.includes('/src/studio/canvas/Canvas.tsx')) return 'assets/studio-canvas-[hash].js'
          return 'assets/[name]-[hash].js'
        },
      },
    },
  },
  test: {include:['tests/unit/**/*.test.*']},
  plugins: [{
    name: 'dojo-isolation',
    configResolved(config) {
      outDir = config.build.outDir
    },
    buildStart() {
      const found = listPublic('public').sort()
      const expected = [...publicAssets].sort()
      if (found.join('\n') !== expected.join('\n')) {
        throw new Error('Public assets are not the allowlist.\nExpected:\n' + expected.join('\n') + '\nFound:\n' + (found.join('\n') || '(none)'))
      }
    },
    transformIndexHtml(html: string) {
      return html.replace(/\s*<link rel="stylesheet"[^>]*studio-canvas[^>]*>/g, '')
    },
    generateBundle() {
      for (const folder of ['guide', 'media', 'system-designs']) {
        if (folder === 'system-designs' && !flags.systemDesign) continue
        const dir = join('.generated', folder)
        if (!existsSync(dir)) throw new Error(`Missing extracted course ${folder}. Run the catalog build first.`)
        for (const rel of listPublic(dir)) {
          this.emitFile({type: 'asset', fileName: `${folder}/${rel}`, source: readFileSync(join(dir, rel))})
        }
      }
      this.emitFile({
        type: 'asset',
        fileName: 'catalog.json',
        source: readFileSync('.generated/catalog.json', 'utf8'),
      })
      for(const lang of ['py','js']) {
        const wasm = lang==='py' ? " 'wasm-unsafe-eval'" : ''
        const policy = "default-src 'none'; script-src 'sha256-"+hash+"' blob:"+wasm+
          "; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"
        this.emitFile({type:'asset',fileName:lang+'.html',
          source:'<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><script>'+controller+'</script>'})
      }
    },
    closeBundle() {
      // GitHub Pages has no SPA fallback. A copy of the shell keeps /kata/:slug on refresh.
      const index = join(outDir, 'index.html')
      if (existsSync(index)) copyFileSync(index, join(outDir, '404.html'))
    },
    configurePreviewServer(server) {
      const runtime = server.config.base + 'runtime/'
      server.middlewares.use((req,res,next)=>{
        if (!req.url?.startsWith(runtime)) return next()
        const match = req.url.slice(runtime.length).match(/^(pyodide\.mjs|pyodide\.asm\.(js|wasm)|python_stdlib\.zip|pyodide-lock\.json)$/)
        if (!match) return next()
        res.setHeader('Cache-Control','private,max-age=3600')
        createReadStream('node_modules/pyodide/'+match[1]).on('error',next).pipe(res)
      })
    }
  }]
})
