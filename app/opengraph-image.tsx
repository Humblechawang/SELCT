import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'SELCT — Keep Your Work Moving'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), 'public/brand/selct-logo-white.png'),
  )
  const src = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0b0b0c',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={360} height={212} alt="" />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            color: '#f4f3ef',
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          <span>Your work moves.</span>
          <span style={{ color: '#c8f03c' }}>Your context stays.</span>
        </div>
      </div>
    ),
    size,
  )
}
