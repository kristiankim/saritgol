import { useState } from 'react';
import { MENU, type MenuItem } from '../data/menu';

const THUMB_BG = 'linear-gradient(135deg,#3A2720 0%,#2a1c17 100%)';

function FoodPlaceholder({ label }: { label: string }) {
  return (
    <div style={{ width: '100%', height: '100%', background: THUMB_BG, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
        <svg viewBox="0 0 1200 320" preserveAspectRatio="none" style={{ width: '100%', height: '100%', opacity: 0.18 }}>
          <path d="M0 280 L 120 240 L 220 200 L 320 230 L 420 150 L 520 200 L 620 90 L 740 170 L 840 130 L 960 210 L 1080 170 L 1200 230 L 1200 320 L 0 320 Z" fill="#C08A3B"/>
        </svg>
      </div>
      <div style={{ position: 'relative', textAlign: 'center', color: '#F4EAD7' }}>
        <svg width="36" height="25" viewBox="0 0 100 70" fill="none">
          <path d="M4 44 C 18 38, 28 22, 38 14 C 44 9, 48 8, 50 8 C 52 8, 56 9, 62 14 C 72 22, 82 38, 96 44" stroke="#F4EAD7" strokeWidth="2.4" strokeLinecap="round"/>
          <circle cx="50" cy="6" r="3" fill="#B6422E"/>
          <path d="M34 56 C 38 64, 62 64, 66 56" stroke="#F4EAD7" strokeWidth="2.4" strokeLinecap="round"/>
        </svg>
        <div style={{ fontFamily: '"Noto Serif KR", serif', fontSize: 13, marginTop: 6, opacity: 0.85 }}>{label}</div>
      </div>
    </div>
  );
}

function Tag({ children }: { children: string }) {
  const styles: Record<string, React.CSSProperties> = {
    'BEST SELLER':    { background: '#B6422E', color: '#F4EAD7' },
    'HOUSE FAVORITE': { background: '#41513B', color: '#F4EAD7' },
    'SPICY':          { background: 'transparent', color: '#B6422E', border: '1px solid #B6422E' },
    'NEW':            { background: '#C08A3B', color: '#171411' },
  };
  const s = styles[children] ?? styles['NEW'];
  return (
    <span style={{
      display: 'inline-block', padding: '2px 7px', fontSize: 9, fontWeight: 600,
      letterSpacing: '0.12em', borderRadius: 2, lineHeight: 1.6, ...s,
    }}>{children}</span>
  );
}

function MenuRow({ item, withPhoto }: { item: MenuItem; withPhoto: boolean }) {
  return (
    <div className="menu-row" style={{
      display: 'grid',
      gridTemplateColumns: withPhoto ? '88px 1fr auto' : '1fr auto',
      gap: 20, alignItems: 'center', padding: '18px 0',
      borderBottom: '1px solid rgba(58,39,32,0.12)',
    }}>
      {withPhoto && (
        <div style={{ width: 88, height: 88, overflow: 'hidden' }}>
          <FoodPlaceholder label={item.ko} />
        </div>
      )}
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: '"Noto Serif KR", serif', fontSize: 19, fontWeight: 600, color: '#171411' }}>{item.ko}</span>
          <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: '#3A2720', letterSpacing: '0.04em', opacity: 0.75 }}>{item.ro}</span>
          {item.tag && <Tag>{item.tag}</Tag>}
        </div>
        <div style={{ fontFamily: '"Inter", sans-serif', fontSize: 14, color: '#3A2720', marginTop: 4, opacity: 0.85 }}>{item.desc}</div>
      </div>
      <div style={{ fontFamily: '"Inter", sans-serif', fontSize: 16, fontWeight: 500, color: '#171411', whiteSpace: 'nowrap' }}>${item.price}</div>
    </div>
  );
}

export default function MenuSection() {
  const [active, setActive] = useState('soups');
  const cat = MENU[active];

  return (
    <section id="menu" style={{ background: '#FFF7E8', color: '#171411', padding: '120px 56px', position: 'relative', overflow: 'hidden' }}>
      {/* Mountain watermark */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 320, pointerEvents: 'none', maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)' }}>
        <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" style={{ width: '100%', height: '100%', opacity: 0.08 }}>
          <path d="M0 280 L 120 240 L 220 200 L 320 230 L 420 150 L 520 200 L 620 90 L 740 170 L 840 130 L 960 210 L 1080 170 L 1200 230 L 1200 320 L 0 320 Z" fill="#C08A3B"/>
        </svg>
      </div>

      <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative' }}>
        <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, letterSpacing: '0.3em', color: '#B6422E', margin: '0 0 8px' }}>THE MENU</p>
        <h2 style={{ fontFamily: '"Fraunces", serif', fontWeight: 400, fontSize: 54, lineHeight: 1.05, margin: '0 0 0', color: '#3A2720', letterSpacing: '-0.01em' }}>
          House favorites &amp; daily comfort
        </h2>

        {/* Tabs */}
        <div role="tablist" className="tabs-scroll" style={{
          display: 'flex', marginTop: 48,
          borderBottom: '1px solid rgba(58,39,32,0.18)',
          overflowX: 'auto', WebkitOverflowScrolling: 'touch' as any,
        }}>
          {Object.entries(MENU).map(([k, c]) => (
            <button
              key={k}
              role="tab"
              aria-selected={active === k}
              onClick={() => setActive(k)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '14px 22px 14px 0', marginRight: 32,
                fontFamily: '"Inter", sans-serif', fontSize: 13, letterSpacing: '0.14em',
                color: active === k ? '#171411' : 'rgba(58,39,32,0.55)',
                fontWeight: active === k ? 600 : 500,
                position: 'relative', transition: 'color .15s',
                textAlign: 'left', whiteSpace: 'nowrap', flex: '0 0 auto',
              }}
            >
              <span style={{ fontFamily: '"Noto Serif KR", serif', fontSize: 14, marginRight: 10, fontWeight: 500, letterSpacing: '0.02em' }}>{c.ko}</span>
              <span style={{ textTransform: 'uppercase' }}>{c.en}</span>
              {active === k && (
                <span style={{ position: 'absolute', left: 0, right: 32, bottom: -1, height: 2, background: '#B6422E' }} />
              )}
            </button>
          ))}
        </div>

        {/* Items */}
        <div style={{ marginTop: 24 }}>
          {cat.items.map((item, i) => (
            <MenuRow key={i} item={item} withPhoto={i < 2} />
          ))}
        </div>

        {/* Footer note */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 32, fontFamily: '"Inter", sans-serif', fontSize: 12, color: 'rgba(58,39,32,0.65)', fontStyle: 'italic' }}>
          <svg width="120" height="14" viewBox="0 0 280 28" fill="none" preserveAspectRatio="none" style={{ opacity: 0.35 }}>
            <path d="M0 22 C 30 18, 50 6, 70 12 C 84 16, 96 22, 110 18 C 130 12, 150 4, 170 10 C 188 16, 200 22, 218 18 C 238 14, 256 8, 280 14"
              stroke="#3A2720" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <span>Spiciness can be adjusted upon request.</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <a href="#" style={{ fontFamily: '"Inter", sans-serif', fontSize: 12, letterSpacing: '0.18em', color: '#3A2720', borderBottom: '1px solid #3A2720', paddingBottom: 4 }}>
            FULL MENU PDF →
          </a>
        </div>
      </div>

      {/* Mobile version */}
      <style>{`
        @media (max-width: 767px) {
          #menu { padding: 56px 0 !important; }
          #menu > div { padding: 0 !important; }
          #menu h2 { font-size: 32px !important; padding: 0 24px; }
          #menu > div > p { padding: 0 24px; }
        }
      `}</style>
    </section>
  );
}
