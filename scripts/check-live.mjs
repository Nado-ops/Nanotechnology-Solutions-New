// Checks the live website and its link to Work Hub.
//   node scripts/check-live.mjs            is the site up, and are its forms accepted?
//   node scripts/check-live.mjs <commit>   also: is this exact version live?
import { readFile } from 'node:fs/promises'

const SITE = 'https://nanotechnology6.co.za'
const expectedVersion = process.argv[2]
const wait = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000))

/** Run a check up to 6 times, 10 seconds apart, because a new version can take a moment to appear. */
async function check(name, run) {
  let problem
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      await run()
      console.log(`OK: ${name}`)
      return
    } catch (error) {
      problem = error
      if (attempt < 6) await wait(10)
    }
  }
  console.error(`PROBLEM: ${name}. ${problem.message}`)
  process.exitCode = 1
}

await check('the website is up', async () => {
  const res = await fetch(SITE)
  if (!res.ok) throw new Error(`It answered with status ${res.status}.`)
})

if (expectedVersion) {
  await check('the new version is live', async () => {
    const res = await fetch(`${SITE}/version.txt?check=${Date.now()}`)
    const live = (await res.text()).trim()
    if (live !== expectedVersion) throw new Error('The live site is still on another version.')
  })
}

await check('Work Hub accepts forms from the website', async () => {
  const config = await readFile('src/config.ts', 'utf8')
  const url = config.match(/leadsUrl: '([^']+)'/)?.[1]
  const key = config.match(/formKey: '([^']+)'/)?.[1]
  if (!url || !key) throw new Error('leadsUrl or formKey is missing in src/config.ts.')
  // This is the question a browser asks before it sends the form. It doesn't create a lead.
  const res = await fetch(`${url}?key=${key}`, { method: 'OPTIONS', headers: { Origin: SITE } })
  if (res.status !== 204) throw new Error(`It answered with status ${res.status}. Check CRM pipeline > Website forms in Work Hub.`)
})
