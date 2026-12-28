// Downloads the page, its scripts and styles, and every file they mention.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const SITE = 'https://0aba8c8d-nanotechnology-solutions-new.nadeemariefdien374.workers.dev'
const FILE = /["'`(=]\/?((?:assets|images|img|media|photos|projects)\/[^"'`()\s?#<>]+\.[a-z0-9]{2,5}|[\w-]+\.(?:png|jpe?g|webp|svg|xml|txt|ico|avif))/gi
const queue = ['index.html', 'sitemap.xml', 'robots.txt']
const seen = new Set(queue)
const log = []

while (queue.length) {
  const path = queue.shift()
  const res = await fetch(`${SITE}/${path === 'index.html' ? '' : path}`)
  const type = res.headers.get('content-type') ?? ''
  // Missing files are answered with the home page, so HTML for another file means "not there".
  if (!res.ok || (type.includes('text/html') && path !== 'index.html')) { log.push(`missing ${path} ${res.status}`); continue }
  const data = Buffer.from(await res.arrayBuffer())
  await mkdir(dirname(`recovery/site/${path}`), { recursive: true })
  await writeFile(`recovery/site/${path}`, data)
  log.push(`saved ${path} ${data.length} ${type}`)
  if (/html|javascript|css/.test(type)) {
    for (const [, found] of data.toString('utf8').matchAll(FILE)) {
      if (!seen.has(found)) { seen.add(found); queue.push(found) }
    }
  }
}
await writeFile('recovery/log.txt', log.join('\n') + '\n')
console.log(log.join('\n'))
