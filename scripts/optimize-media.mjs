// Makes web-sized copies of the artwork: `npm run optimize`
//
// Run this after adding or replacing a file in public/materials or public/process, then
// commit the results. Originals are never changed. Only files the site uses are processed,
// and files that are already up to date are skipped.
// Needs: brew install webp ffmpeg
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const THUMB_WIDTH = 720 // cards: up to ~350px wide, doubled for sharp screens
const FULL_WIDTH = 2000 // a work's own page
const JOBS = 3

const root = path.resolve(import.meta.dirname, '..')
const pub = path.join(root, 'public')
const siteCode = ['src/main.ts', 'index.html'].map(f => readFileSync(path.join(root, f), 'utf8')).join('\n')
const size = file => statSync(file).size

/** Creates `out` with `make(tmp)` unless it is already newer than its source. */
async function build(src, out, make) {
  if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) return
  const tmp = path.join(path.dirname(out), `tmp-${path.basename(out)}`)
  await make(tmp)
  renameSync(tmp, out)
}

async function webp(src, out, maxWidth, quality) {
  const { stdout } = await run('sips', ['-g', 'pixelWidth', src]).catch(() => ({ stdout: '' }))
  const width = Number(stdout.match(/pixelWidth: (\d+)/)?.[1] ?? Infinity)
  // Keep the ICC profile so Display P3 artwork keeps its colors
  const resize = width > maxWidth ? ['-resize', String(maxWidth), '0'] : []
  await run('cwebp', ['-quiet', '-q', String(quality), '-m', '6', '-sharp_yuv', '-metadata', 'icc', ...resize, src, '-o', out])
}

const mp4 = (src, out, args) =>
  run('ffmpeg', ['-v', 'error', '-y', '-i', src, ...args, '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out])

async function optimize(rel) {
  const src = path.join(pub, rel)
  const ext = path.extname(rel).toLowerCase()
  const stem = `optimized/${rel.replace(/\.\w+$/, '')}`
  const at = p => path.join(pub, p)
  mkdirSync(path.dirname(at(stem)), { recursive: true })
  const entry = {}

  if (['.mov', '.mp4'].includes(ext)) {
    Object.assign(entry, { thumb: `${stem}.thumb.mp4`, full: `${stem}.full.mp4`, poster: `${stem}.poster.webp` })
    await build(src, at(entry.thumb), out => mp4(src, out, ['-an', '-vf', "scale='min(540,iw)':-2", '-crf', '26']))
    await build(src, at(entry.full), out => mp4(src, out, ['-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-crf', '20', '-c:a', 'aac', '-b:a', '128k']))
    await build(src, at(entry.poster), async out => {
      const frame = `${out}.png`
      await run('ffmpeg', ['-v', 'error', '-y', '-i', src, '-frames:v', '1', '-update', '1', frame])
      await webp(frame, out, THUMB_WIDTH, 80)
      await run('rm', [frame])
    })
  } else if (ext === '.gif') {
    entry.thumb = entry.full = `${stem}.webp`
    await build(src, at(entry.full), out => run('gif2webp', ['-quiet', '-lossy', '-q', '80', '-m', '6', src, '-o', out]))
  } else {
    Object.assign(entry, { thumb: `${stem}.thumb.webp`, full: `${stem}.full.webp` })
    await build(src, at(entry.thumb), out => webp(src, out, THUMB_WIDTH, 82))
    await build(src, at(entry.full), out => webp(src, out, FULL_WIDTH, 88))
  }

  // If a copy didn't come out smaller, use the original instead
  for (const kind of ['thumb', 'full']) if (size(at(entry[kind])) >= size(src)) entry[kind] = rel
  return [rel, entry]
}

const files = ['materials', 'process'].flatMap(dir =>
  readdirSync(path.join(pub, dir))
    .filter(f => /\.(jpe?g|png|gif|mov|mp4)$/i.test(f))
    .filter(f => siteCode.includes(`${dir}/${f}`) || (dir === 'process' && siteCode.includes(`'${f}'`)))
    .map(f => `${dir}/${f}`))

const results = []
const queue = [...files]
await Promise.all(Array.from({ length: JOBS }, async () => {
  for (let f; (f = queue.shift()); ) results.push(await optimize(f))
}))
results.sort(([a], [b]) => a.localeCompare(b))
writeFileSync(path.join(root, 'src/media.json'), JSON.stringify(Object.fromEntries(results), null, 2) + '\n')

const mb = list => (list.reduce((n, f) => n + size(path.join(pub, f)), 0) / 1048576).toFixed(1)
console.log(`${files.length} files. Originals: ${mb(files)} MB, cards: ${mb(results.map(([, e]) => e.thumb))} MB, full size: ${mb(results.map(([, e]) => e.full))} MB`)
