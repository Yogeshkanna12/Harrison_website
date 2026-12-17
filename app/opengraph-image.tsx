import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site-config';

export const alt = `${siteConfig.name} — Local business representation and networking in Singapore`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          color: '#f6f3ec',
          background:
            'radial-gradient(circle at 82% 30%, rgba(166,163,184,0.45), transparent 45%), radial-gradient(circle at 70% 95%, rgba(184,169,217,0.25), transparent 40%), linear-gradient(160deg, #0b1a33, #050d1c)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              border: '2px solid #c9a45c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              color: '#e6d0a0',
            }}
          >
            H
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</span>
            <span style={{ fontSize: 18, letterSpacing: 4, color: '#d8b878', textTransform: 'uppercase' }}>
              Singapore · Networking as a Service
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          <span>Your Business.</span>
          <span style={{ color: '#e6d0a0' }}>My Network.</span>
          <span>New Opportunities.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#b9c3d6' }}>
          Local business representation for international startups & SMEs in Singapore
        </div>
      </div>
    ),
    size
  );
}
