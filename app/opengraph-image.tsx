import { ImageResponse } from 'next/og'

export const alt = 'Chibuzor Ojukwu, Senior Backend Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0b0e14 0%, #0f1a22 60%, #0c2a2a 100%)',
          color: '#f1f5f9',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#2dd4bf', letterSpacing: 2 }}>SENIOR BACKEND ENGINEER</div>
        <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, marginTop: 16 }}>Chibuzor Ojukwu</div>
        <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: '#cbd5e1', maxWidth: 980, lineHeight: 1.35 }}>
          I find the problems worth fixing, write up the design and bring the team with me.
        </div>
      </div>
    ),
    size
  )
}
