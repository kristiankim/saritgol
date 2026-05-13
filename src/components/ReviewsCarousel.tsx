import { useState, useEffect } from 'react';
import { REVIEWS } from '../data/reviews';

function Stars({ n = 5, size = 18 }: { n?: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1, color: '#C08A3B' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 16 16" fill={i < n ? '#C08A3B' : 'rgba(192,138,59,0.25)'}>
          <path d="M8 1.5l2 4.6 5 .5-3.7 3.4 1.1 4.9L8 12.2l-4.4 2.7 1.1-4.9L1 6.6l5-.5z"/>
        </svg>
      ))}
    </span>
  );
}

export default function ReviewsCarousel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % REVIEWS.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ background: '#F4EAD7', color: '#171411', padding: '120px 56px' }}>
      <div style={{ maxWidth: 920, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, letterSpacing: '0.3em', color: '#B6422E', margin: '0 0 18px' }}>
          WHAT GUESTS SAY
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginBottom: 32 }}>
          <Stars n={5} size={18} />
          <span style={{ fontFamily: '"Fraunces", serif', fontSize: 22, color: '#3A2720' }}>4.4</span>
          <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 13, color: 'rgba(58,39,32,0.65)' }}>· 365+ reviews on Google &amp; Yelp</span>
        </div>

        <div style={{ minHeight: 200, position: 'relative' }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{
              position: i === idx ? 'relative' : 'absolute',
              inset: 0,
              opacity: i === idx ? 1 : 0,
              transition: 'opacity .6s',
              pointerEvents: i === idx ? 'auto' : 'none',
            }}>
              <p style={{ fontFamily: '"Fraunces", serif', fontStyle: 'italic', fontSize: 28, lineHeight: 1.4, color: '#3A2720', margin: 0, textWrap: 'balance' as any }}>
                "{r.body}"
              </p>
              <div style={{ marginTop: 24, fontFamily: '"Inter", sans-serif', fontSize: 13, color: 'rgba(58,39,32,0.7)', letterSpacing: '0.08em' }}>
                — {r.name.toUpperCase()} &nbsp;·&nbsp; via {r.source}
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 36 }}>
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Review ${i + 1}`}
              style={{
                width: i === idx ? 24 : 8, height: 6, border: 'none', cursor: 'pointer',
                background: i === idx ? '#B6422E' : 'rgba(58,39,32,0.25)',
                transition: 'all .3s', padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          /* Static on mobile — hide dots, show first review only */
          section[style*="#F4EAD7"] { padding: 56px 24px !important; }
        }
      `}</style>
    </section>
  );
}
