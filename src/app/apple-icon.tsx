import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #059669, #10b981)', borderRadius: 36, color: '#fff' }}>
        <div style={{ fontSize: 82 }}>🥗</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>DIARIO</div>
      </div>
    ),
    { ...size }
  );
}
