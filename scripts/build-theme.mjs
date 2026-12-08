// Builds themes/ff7.css: inlines materia-ui-css (fonts as data URIs) into the Marp theme.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
const require = createRequire(import.meta.url)
const dist = dirname(require.resolve('@bruceblay/materia-ui-css/package.json')) + '/dist'
const mime = { woff: 'font/woff', woff2: 'font/woff2' }
const mako = readFileSync(join(dist, 'mako.css'), 'utf8').replace(
  /url\("\.\/fonts\/([^"]+)"\)/g,
  (_, f) => `url("data:${mime[f.split('.').pop()]};base64,${readFileSync(join(dist, 'fonts', f)).toString('base64')}")`)
const src = readFileSync('src/ff7.src.css', 'utf8')
writeFileSync('themes/ff7.css', src.replace('/*__MAKO__*/', () => mako))
console.log('themes/ff7.css written')
