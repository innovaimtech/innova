import sharp from 'sharp'
import path from 'node:path'

const projectRoot = process.cwd()

const jobs = [
  {
    input: path.join(projectRoot, 'public/brand/logo-light.jpeg'),
    output: path.join(projectRoot, 'public/brand/logo-header-light.png'),
    crop: { left: 24, top: 110, width: 1206, height: 470 },
    shouldRemove: (r, g, b) => r > 236 && g > 236 && b > 236,
  },
  {
    input: path.join(projectRoot, 'public/brand/logo-dark.jpeg'),
    output: path.join(projectRoot, 'public/brand/logo-header-dark.png'),
    crop: { left: 24, top: 110, width: 1206, height: 470 },
    shouldRemove: (r, g, b) => Math.max(r, g, b) < 28,
  },
]

for (const job of jobs) {
  const image = sharp(job.input).extract(job.crop)
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true })

  for (let index = 0; index < data.length; index += info.channels) {
    const r = data[index]
    const g = data[index + 1]
    const b = data[index + 2]

    if (job.shouldRemove(r, g, b)) {
      data[index + 3] = 0
    }
  }

  await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: info.channels,
    },
  })
    .trim()
    .png()
    .toFile(job.output)
}

console.log('Logos transparentes generados correctamente.')
