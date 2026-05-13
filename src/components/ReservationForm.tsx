import { useState } from 'react';

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

const TIMES = ['11:30 AM','12:00 PM','12:30 PM','1:00 PM','5:30 PM','6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM'];
const GUESTS = ['1 guest','2 guests','3 guests','4 guests','5 guests','6 guests','7 guests','8 guests','9+ — call us'];

function inputStyle(hasErr: boolean): React.CSSProperties {
  return {
    background: 'transparent', border: 'none',
    borderBottom: hasErr ? '1px solid #B6422E' : '1px solid rgba(244,234,215,0.3)',
    color: '#F4EAD7', fontFamily: '"Inter", sans-serif', fontSize: 15,
    padding: '10px 0', outline: 'none', width: '100%', transition: 'border-color .2s',
  };
}

function Field({ id, label, children, err, touched }: {
  id: string; label: string; children: React.ReactNode; err?: string; touched?: boolean;
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 10, letterSpacing: '0.2em', color: '#C08A3B', textTransform: 'uppercase' }}>{label}</span>
      {children}
      {err && touched && <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: '#B6422E' }}>{err}</span>}
    </label>
  );
}

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>({ name: '', phone: '', date: '', time: '7:00 PM', guests: '2 guests', note: '' });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const errs = {
    name:  !form.name.trim() ? 'Please enter a name' : '',
    phone: !/^[\d\s().+-]{7,}$/.test(form.phone) ? 'Enter a valid phone' : '',
    date:  !form.date ? 'Pick a date' : '',
  };
  const valid = !errs.name && !errs.phone && !errs.date;

  const touch = (id: string) => setTouched(t => ({ ...t, [id]: true }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, phone: true, date: true });
    if (valid) setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setTouched({});
    setForm({ name: '', phone: '', date: '', time: '7:00 PM', guests: '2 guests', note: '' });
  }

  return (
    <section id="reservations" style={{ background: '#3A2720', color: '#F4EAD7', padding: '120px 56px', position: 'relative', overflow: 'hidden' }}>
      {/* Mountain watermark */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5 }}>
        <svg viewBox="0 0 1200 320" preserveAspectRatio="none" style={{ width: '100%', height: '100%', opacity: 0.08 }}>
          <path d="M0 280 L 120 240 L 220 200 L 320 230 L 420 150 L 520 200 L 620 90 L 740 170 L 840 130 L 960 210 L 1080 170 L 1200 230 L 1200 320 L 0 320 Z" fill="#C08A3B"/>
        </svg>
      </div>

      <div style={{ maxWidth: 1080, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, position: 'relative' }}>
        {/* Left: copy */}
        <div>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, letterSpacing: '0.3em', color: '#C08A3B', margin: '0 0 12px' }}>RESERVATIONS</p>
          <h2 style={{ fontFamily: '"Fraunces", serif', fontWeight: 400, fontSize: 46, lineHeight: 1.1, margin: '0 0 18px', letterSpacing: '-0.01em' }}>
            Book a table.<br/>Bring everyone.
          </h2>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: 15, lineHeight: 1.65, color: 'rgba(244,234,215,0.75)', margin: '0 0 28px', maxWidth: 340 }}>
            We hold tables for parties of two to ten. For larger groups or private dining, please call us directly.
          </p>
          <div style={{ borderTop: '1px solid rgba(244,234,215,0.15)', paddingTop: 24, fontFamily: '"Inter", sans-serif', fontSize: 14, color: 'rgba(244,234,215,0.85)', lineHeight: 2 }}>
            <div><span style={{ color: '#C08A3B' }}>Call</span>&nbsp;&nbsp;(201) 944-1201</div>
            <div><span style={{ color: '#C08A3B' }}>Hours</span>&nbsp;&nbsp;11AM – 10PM, daily</div>
          </div>
        </div>

        {/* Right: form or success */}
        {submitted ? (
          <div style={{ background: 'rgba(244,234,215,0.06)', padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', justifyContent: 'center' }}>
            <svg width="48" height="34" viewBox="0 0 100 70" fill="none">
              <path d="M4 44 C 18 38, 28 22, 38 14 C 44 9, 48 8, 50 8 C 52 8, 56 9, 62 14 C 72 22, 82 38, 96 44" stroke="#C08A3B" strokeWidth="2.4" strokeLinecap="round"/>
              <circle cx="50" cy="6" r="3" fill="#B6422E"/>
              <path d="M34 56 C 38 64, 62 64, 66 56" stroke="#C08A3B" strokeWidth="2.4" strokeLinecap="round"/>
            </svg>
            <div style={{ fontFamily: '"Fraunces", serif', fontSize: 32, lineHeight: 1.2 }}>
              Thank you, {form.name.split(' ')[0]}.
            </div>
            <div style={{ fontFamily: '"Inter", sans-serif', fontSize: 15, color: 'rgba(244,234,215,0.8)', lineHeight: 1.6 }}>
              Your request for {form.guests} on {form.date} at {form.time} has been received. We'll text {form.phone} shortly to confirm.
            </div>
            <button onClick={reset} style={{
              marginTop: 8, background: 'transparent', color: '#C08A3B',
              border: '1px solid #C08A3B', padding: '10px 20px',
              fontFamily: '"Inter", sans-serif', fontSize: 12, letterSpacing: '0.18em', cursor: 'pointer',
            }}>
              BOOK ANOTHER →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px 24px' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <Field id="name" label="Name" err={errs.name} touched={touched.name}>
                <input
                  type="text" placeholder="Your name" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  onBlur={() => touch('name')}
                  style={inputStyle(!!(errs.name && touched.name))}
                />
              </Field>
            </div>
            <Field id="phone" label="Phone" err={errs.phone} touched={touched.phone}>
              <input
                type="tel" placeholder="(201) 555-0000" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                onBlur={() => touch('phone')}
                style={inputStyle(!!(errs.phone && touched.phone))}
              />
            </Field>
            <Field id="guests" label="Party Size">
              <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} style={inputStyle(false)}>
                {GUESTS.map(g => <option key={g} style={{ color: '#171411' }}>{g}</option>)}
              </select>
            </Field>
            <Field id="date" label="Date" err={errs.date} touched={touched.date}>
              <input
                type="date" value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                onBlur={() => touch('date')}
                style={{ ...inputStyle(!!(errs.date && touched.date)), colorScheme: 'dark' } as React.CSSProperties}
              />
            </Field>
            <Field id="time" label="Time">
              <select value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} style={inputStyle(false)}>
                {TIMES.map(t => <option key={t} style={{ color: '#171411' }}>{t}</option>)}
              </select>
            </Field>
            <div style={{ gridColumn: '1 / -1' }}>
              <Field id="note" label="Note (optional)">
                <input
                  type="text" placeholder="Allergies, occasion, seating preference…"
                  value={form.note} onChange={e => setForm({ ...form, note: e.target.value })}
                  style={inputStyle(false)}
                />
              </Field>
            </div>
            <div style={{ gridColumn: '1 / -1', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <span style={{ fontFamily: '"Inter", sans-serif', fontSize: 11, color: 'rgba(244,234,215,0.5)' }}>
                You'll receive a text confirmation within 30 minutes.
              </span>
              <button
                type="submit"
                style={{ background: '#B6422E', color: '#F4EAD7', border: 'none', padding: '15px 32px', fontFamily: '"Inter", sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', cursor: 'pointer', transition: 'background .15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#9C4A3A')}
                onMouseLeave={e => (e.currentTarget.style.background = '#B6422E')}
              >
                REQUEST TABLE →
              </button>
            </div>
          </form>
        )}
      </div>

      <style>{`
        @media (max-width: 767px) {
          #reservations { padding: 56px 24px !important; }
          #reservations > div { grid-template-columns: 1fr !important; gap: 32px !important; }
          #reservations h2 { font-size: 34px !important; }
          #reservations form { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
