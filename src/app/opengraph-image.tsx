import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { OG_SIZE, loadOgFont } from '@/lib/og'

export const dynamic = 'force-static'

export const alt = `${site.name} | ${site.role}`
export const size = OG_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const fontData = loadOgFont()

  return new ImageResponse(
    (
      <div
        style={{
          background: '#ffffff',
          color: '#0a0a0a',
          fontFamily: 'Geist',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ fontSize: 44, lineHeight: 1.5 }}>{site.name}</div>
        <div style={{ fontSize: 44, lineHeight: 1.5, color: '#737373' }}>{site.role}</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Geist', data: fontData, weight: 400, style: 'normal' }],
    },
  )
}
