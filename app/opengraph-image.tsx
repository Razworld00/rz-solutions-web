import { ImageResponse } from 'next/og';

export const alt = 'Raznet Solutions — Intelligent systems. Engineered for impact.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '66px 76px', color: '#f4f7fc',
        background: 'radial-gradient(ellipse at 78% 24%, rgba(72,126,218,.36), transparent 42%), radial-gradient(ellipse at 20% 90%, rgba(58,194,190,.14), transparent 38%), #07090e',
        fontFamily: 'Arial, sans-serif', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: .18, backgroundImage: 'linear-gradient(rgba(140,170,210,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(140,170,210,.25) 1px, transparent 1px)', backgroundSize: '58px 58px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, position: 'relative' }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(130,180,255,.55)', background: 'rgba(75,130,210,.18)', color: '#8dbbff', fontSize: 31, fontWeight: 700 }}>R</div>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -1, display: 'flex', alignItems: 'center' }}>RAZNET SOLUTIONS<span style={{ color: '#70a9ff' }}>.</span></div>
          <div style={{ marginLeft: 'auto', border: '1px solid rgba(125,175,245,.3)', borderRadius: 30, padding: '10px 18px', color: '#9ec4ff', fontSize: 13, letterSpacing: 2 }}>AI · SOFTWARE · SYSTEMS</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, position: 'relative', maxWidth: 980 }}>
          <div style={{ color: '#83b8ff', fontSize: 17, fontWeight: 700, letterSpacing: 5 }}>INTELLIGENT TECHNOLOGY PARTNER</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -5, fontWeight: 700, display: 'flex', flexDirection: 'column' as const }}><div>Intelligent systems.</div><div style={{ color: '#85b9ff' }}>Engineered for impact.</div></div>
          <div style={{ color: '#a8b6ca', fontSize: 24, lineHeight: 1.5, maxWidth: 850 }}>AI-powered software engineering, enterprise integration and digital transformation.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(150,180,220,.22)', paddingTop: 22, position: 'relative', color: '#8292a9', fontSize: 16 }}>
          <span>Raznet Solutions (Pty) Ltd</span><span>South Africa · Built for business outcomes</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
