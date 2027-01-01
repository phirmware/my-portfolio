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
          background: 'linear-gradient(135deg, #080b14 0%, #0f1630 60%, #1e1545 100%)',
          color: '#f1f5f9',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#22d3ee', letterSpacing: 2 }}>SENIOR BACKEND ENGINEER</div>
        <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, marginTop: 16 }}>Chibuzor Ojukwu</div>
        <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: '#cbd5e1', maxWidth: 980, lineHeight: 1.35 }}>
          Event-driven systems where every event has to take effect exactly once, and LLM tooling you can measure.
        </div>
      </div>
    ),
    size
  )
}
