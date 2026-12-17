import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
let html = await readFile(resolve(dist, 'index.html'), 'utf8')

const scriptMatch = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
const styleMatch = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/)

if (!scriptMatch || !styleMatch) {
  throw new Error('Could not find the built JavaScript and CSS assets in dist/index.html')
}

const script = await readFile(resolve(dist, scriptMatch[1].slice(1)), 'utf8')
const styles = await readFile(resolve(dist, styleMatch[1].slice(1)), 'utf8')
html = html
  .replace(scriptMatch[0], '')
  .replace(styleMatch[0], () => `<style>\n${styles}\n</style>`)
  .replace(
    '</body>',
    () => `<script>\n${script.replace(/<\/script/gi, '<\\/script')}\n</script>\n</body>`,
  )

const offlinePath = resolve(dist, 'offline', 'index.html')
await mkdir(dirname(offlinePath), { recursive: true })
await writeFile(offlinePath, html)
console.log(`Created ${offlinePath}`)
