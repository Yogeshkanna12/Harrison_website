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
          color: '#f4efe6',
          background:
            'radial-gradient(circle at 82% 30%, rgba(201,162,75,0.45), transparent 45%), radial-gradient(circle at 70% 95%, rgba(201,162,75,0.25), transparent 40%), linear-gradient(160deg, #161412, #0a0a0a)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              border: '2px solid #c9a24b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              color: '#f1d58a',
            }}
          >
            H
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</span>
            <span style={{ fontSize: 18, letterSpacing: 4, color: '#ddbb68', textTransform: 'uppercase' }}>
              Singapore · Networking as a Service
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          <span>Your Business.</span>
          <span style={{ color: '#f1d58a' }}>My Network.</span>
          <span>New Opportunities.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#b3aa9b' }}>
          Local business representation for international startups & SMEs in Singapore
        </div>
      </div>
    ),
    size
  );
}
