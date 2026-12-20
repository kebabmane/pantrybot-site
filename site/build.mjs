// A Pages artifact contains only the public SPA, never the repository or dashboard.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const repository = process.env.GITHUB_REPOSITORY
if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repository ?? '')) {
  throw new Error('Set GITHUB_REPOSITORY to the GitHub owner/repository for this release.')
}

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const assets = [
  'app.js', 'style.css', 'art/logo.svg', 'art/day.webp', 'art/night.webp',
  'art/pantry.webp', 'art/quarry.webp', 'art/farm.webp', 'art/guard.webp',
  'fonts/dm-sans-latin-wght-normal.woff2', 'fonts/ibm-plex-mono-latin-600-normal.woff2',
  'fonts/jersey-10-latin-400-normal.woff2', 'fonts/dm-sans-LICENSE.txt',
  'fonts/ibm-plex-mono-LICENSE.txt', 'fonts/jersey-10-LICENSE.txt',
]
const html = readFileSync('public/index.html', 'utf8')
const placeholder = '<meta name="repository" content="">'
if (!html.includes(placeholder)) throw new Error('Missing repository metadata')

rmSync('dist', { recursive: true, force: true })
for (const directory of ['dist/art', 'dist/fonts']) mkdirSync(directory, { recursive: true })
for (const asset of assets) copyFileSync('public/' + asset, 'dist/' + asset)
writeFileSync('dist/index.html', html.replace(placeholder,
  `<meta name="repository" content="https://github.com/${repository}">`))
