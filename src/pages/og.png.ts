import type { APIRoute } from 'astro'
import sharp from 'sharp'
import { AVATAR_URL } from '../avatar'

const DIAMETER = 318
const circle = Buffer.from(
  `<svg width="${DIAMETER}" height="${DIAMETER}"><circle cx="50%" cy="50%" r="50%"/></svg>`
)

export const GET: APIRoute = async () => {
  const response = await fetch(AVATAR_URL)
  if (!response.ok) throw new Error(`GitHub avatar: ${response.status}`)

  const portrait = await sharp(await response.arrayBuffer())
    .resize(DIAMETER)
    .composite([{ input: circle, blend: 'dest-in' }])
    .png()
    .toBuffer()
  const card = await sharp('src/assets/og.png')
    .composite([{ input: portrait, left: 441, top: 111 }])
    .png()
    .toBuffer()

  return new Response(new Uint8Array(card), { headers: { 'Content-Type': 'image/png' } })
}
