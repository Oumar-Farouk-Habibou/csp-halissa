import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const dir = 'public/assets/img'
const files = (await readdir(dir).catch(() => [])).filter((f) => /\.(jpe?g|png)$/i.test(f))

for (const f of files) {
  const src = path.join(dir, f)
  const base = src.replace(/\.(jpe?g|png)$/i, '')
  const srcTime = (await stat(src)).mtimeMs
  for (const [ext, opts] of [['webp', { quality: 80 }], ['avif', { quality: 50 }]]) {
    const out = `${base}.${ext}`
    try { if ((await stat(out)).mtimeMs >= srcTime) continue } catch {}
    await sharp(src).rotate().resize({ width: 1920, withoutEnlargement: true })[ext](opts).toFile(out)
    console.log('✓', out)
  }
}