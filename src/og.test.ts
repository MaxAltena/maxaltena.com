import { afterEach, expect, spyOn, test } from 'bun:test'
import type { APIContext } from 'astro'
import sharp from 'sharp'
import { AVATAR_URL } from './avatar'
import { GET } from './pages/og.png'

const fetchMock = spyOn(globalThis, 'fetch')

afterEach(() => {
  fetchMock.mockReset()
})

const pixel = async (image: ArrayBuffer, left: number, top: number): Promise<number[]> => [
  ...(await sharp(image).extract({ left, top, width: 1, height: 1 }).removeAlpha().raw().toBuffer())
]

test('the social card shows the GitHub avatar in a circle', async () => {
  const avatar = await sharp({
    create: { width: 460, height: 460, channels: 3, background: '#ff0000' }
  })
    .png()
    .toBuffer()
  fetchMock.mockResolvedValue(new Response(new Uint8Array(avatar)))

  const response = await GET({} as APIContext)
  const card = await response.arrayBuffer()

  expect(fetchMock).toHaveBeenCalledWith(AVATAR_URL)
  expect(await pixel(card, 600, 270)).toEqual([255, 0, 0])
  expect(await pixel(card, 445, 115)).not.toEqual([255, 0, 0])
})

test('the build stops when GitHub does not give the avatar', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 503 }))

  await expect(GET({} as APIContext)).rejects.toThrow('503')
})
