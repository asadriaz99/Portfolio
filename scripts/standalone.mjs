// Make an optional local preview that opens directly from the file system.
import { readFileSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'

const types = {
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
}
const read = (path) => readFileSync('dist' + path, 'utf8')
const assets = /\/(?:assets\/)?[a-z0-9_.-]+\.(?:woff2?|webp|webm|pdf|svg)\b/gi
const inline = (text) =>
  text.replace(assets, (file) => {
    const data = readFileSync('dist' + file).toString('base64')
    return 'data:' + types[extname(file)] + ';base64,' + data
  })
const html = read('/index.html')
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
    (_, css) => '<style>' + inline(read(css)) + '</style>',
  )
  .replace(
    /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, js) =>
      '<script type="module">' +
      inline(read(js)).replaceAll('</script', '<\\/script') +
      '</script>',
  )
  .replace('/mark.svg', (file) => inline(file))
writeFileSync('Asad-Riaz.html', html)
