import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// DEALERS moved inside component (uses t())

const TIMES = ['09:00','10:00','11:00','13:00','14:00','15:00','16:00'];

function getNext10Days() {
  return Array.from({length: 10}, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i + 1); return d;
  }).filter(d => d.getDay() !== 0);
}

export default function ServicePage() {
  const { t } = useTranslation();

  const DEALERS = [
    { id: 'd1', name: t('dealers.rozybakieva'), address: t('dealers.rozybakievaAddr'), hours: `${t('dealers.monSat')} 08:00–20:00` },
    { id: 'd2', name: t('dealers.dostyk'),       address: t('dealers.dostykAddr'),       hours: `${t('dealers.monSun')} 08:00–21:00` },
    { id: 'd3', name: t('dealers.nazarbayeva'),  address: t('dealers.nazarbayevaAddr'),  hours: `${t('dealers.monSat')} 09:00–19:00` },
  ];

  // SERVICES внутри компонента — использует t()
  const SERVICES = [
    { id: 'to',       name: t('servicePage.svcTO'),       desc: t('servicePage.svcTODesc'),       dur: t('servicePage.dur2h'), price: 'от 45 000 ₸' },
    { id: 'diag',     name: t('servicePage.svcDiag'),     desc: t('servicePage.svcDiagDesc'),     dur: t('servicePage.dur1h'), price: 'от 12 000 ₸' },
    { id: 'tires',    name: t('servicePage.svcTires'),    desc: t('servicePage.svcTiresDesc'),    dur: t('servicePage.dur1h'), price: 'от 8 000 ₸'  },
    { id: 'body',     name: t('servicePage.svcBody'),     desc: t('servicePage.svcBodyDesc'),     dur: t('servicePage.priceEstimate'), price: t('servicePage.priceEstimate') },
    { id: 'warranty', name: t('servicePage.svcWarranty'), desc: t('servicePage.svcWarrantyDesc'), dur: t('servicePage.priceAgreement'), price: t('servicePage.priceFree') },
    { id: 'insur',    name: t('servicePage.svcInsur'),    desc: t('servicePage.svcInsurDesc'),    dur: t('servicePage.priceAgreement'), price: t('servicePage.pricePolicy') },
  ];

  // "Как это работает" — переменная items, НЕ t
  const HOW_ITEMS = [
    ['01', t('servicePage.how1')],
    ['02', t('servicePage.how2')],
    ['03', t('servicePage.how3')],
    ['04', t('servicePage.how4')],
  ];

  const [service,   setService]   = useState('');
  const [dealer,    setDealer]    = useState('');
  const [date,      setDate]      = useState(null);
  const [time,      setTime]      = useState('');
  const [vin,       setVin]       = useState('');
  const [comment,   setComment]   = useState('');
  const [submitted, setSubmitted] = useState(false);
  const days = getNext10Days();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'service_requests'), {
        serviceId:   service,
        serviceName: SERVICES.find(s => s.id === service)?.name || service,
        dealerId:    dealer,
        dealerName:  DEALERS.find(d => d.id === dealer)?.name || '',
        date:        date ? date.toISOString() : null,
        time,
        vin:         vin || null,
        comment,
        status:      'pending',
        createdAt:   serverTimestamp(),
      });
    } catch (e) {
      console.error('Service save error:', e);
    }
    setSubmitted(true);
  };

  if (submitted) return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '440px', padding: '0 24px' }}>
        <div style={{ width: '60px', height: '60px', border: '1px solid var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', color: 'var(--accent)', fontSize: '22px' }}>✓</div>
        <h2 style={{ fontSize: '36px', fontWeight: 300, marginBottom: '12px' }}>{t('servicePage.success')}</h2>
        <div style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '1px', color: 'var(--accent)', marginBottom: '16px' }}>
          KM-SV-{Date.now().toString().slice(-6)}
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '32px' }}>
          {t('servicePage.successNote')}
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <Link to="/account" className="btn-primary">{t('servicePage.toOrders')}</Link>
          <Link to="/"        className="btn-ghost">{t('servicePage.toHome')}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ padding: '72px 0 52px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '14px' }}>KM Service</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300 }}>{t('servicePage.title')}</h1>
        </div>
      </div>

      <div className="container" style={{ padding: '52px 48px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '56px', alignItems: 'start' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>

            {/* 1. Services */}
            <Section label="1" title={t('servicePage.stepService')}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {SERVICES.map(s => (
                  <button type="button" key={s.id} onClick={() => setService(s.id)} style={{
                    border: '1px solid', borderColor: service === s.id ? 'var(--accent)' : 'var(--border)',
                    background: service === s.id ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                    borderRadius: 'var(--r-sm)', padding: '14px', cursor: 'pointer', textAlign: 'left', transition: 'var(--t)',
                  }}>
                    <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '3px', color: 'var(--text)' }}>{s.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-sec)', marginBottom: '6px', lineHeight: '1.4' }}>{s.desc}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--text-sec)' }}>⏱ {s.dur}</span>
                      <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--accent)' }}>{s.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </Section>

            {/* 2. VIN */}
            <Section label="2" title={t('servicePage.stepVin')}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">{t('servicePage.vinLabel')}</label>
                  <input
                    type="text" value={vin}
                    onChange={e => setVin(e.target.value.toUpperCase())}
                    placeholder="KMJQ20260000X"
                    className="form-input" maxLength={13}
                    style={{ fontFamily: 'monospace', letterSpacing: '0.12em' }}
                  />
                  <div style={{ fontSize: '11px', color: 'var(--text-sec)', marginTop: '4px' }}>{t('servicePage.vinHint')}</div>
                </div>
                <div className="form-group">
                  <label className="form-label">{t('servicePage.commentLabel')}</label>
                  <textarea
                    value={comment} onChange={e => setComment(e.target.value)}
                    placeholder={t('servicePage.commentPlaceholder')}
                    className="form-input" rows={3} style={{ resize: 'vertical' }}
                  />
                </div>
              </div>
            </Section>

            {/* 3. Dealer */}
            <Section label="3" title={t('servicePage.stepDealer')}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {DEALERS.map(d => (
                  <button type="button" key={d.id} onClick={() => setDealer(d.id)} style={{
                    border: '1px solid', borderColor: dealer === d.id ? 'var(--accent)' : 'var(--border)',
                    background: dealer === d.id ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                    borderRadius: 'var(--r-sm)', padding: '14px 16px', cursor: 'pointer', textAlign: 'left', transition: 'var(--t)',
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px', color: 'var(--text)' }}>{d.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-sec)' }}>{d.address} · {d.hours}</div>
                  </button>
                ))}
              </div>
            </Section>

            {/* 4. Date + Time */}
            <Section label="4" title={t('servicePage.dateSection')}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '5px', marginBottom: '14px' }}>
                {days.map(d => {
                  const sel = date?.toDateString() === d.toDateString();
                  return (
                    <button type="button" key={d.toISOString()} onClick={() => setDate(d)} style={{
                      padding: '8px 3px', textAlign: 'center',
                      background: sel ? 'var(--accent)' : 'var(--surface2)',
                      color:      sel ? 'var(--bg)' : 'var(--text-sec)',
                      border: '1px solid', borderColor: sel ? 'var(--accent)' : 'var(--border)',
                      borderRadius: 'var(--r-xs)', cursor: 'pointer', transition: 'var(--t)',
                    }}>
                      <div style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '2px' }}>
                        {new Intl.DateTimeFormat('ru', {weekday:'short'}).format(d)}
                      </div>
                      <div style={{ fontSize: '18px' }}>{d.getDate()}</div>
                    </button>
                  );
                })}
              </div>
              {date && (
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {TIMES.map(slot => (
                    <button type="button" key={slot} onClick={() => setTime(slot)} style={{
                      padding: '8px 14px', fontSize: '12px', fontWeight: 600,
                      background: time === slot ? 'var(--accent)' : 'var(--surface2)',
                      color:      time === slot ? 'var(--bg)'     : 'var(--text-sec)',
                      border: '1px solid', borderColor: time === slot ? 'var(--accent)' : 'var(--border)',
                      borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                    }}>{slot}</button>
                  ))}
                </div>
              )}
            </Section>

            <button type="submit" className="btn-primary btn-lg" style={{ alignSelf: 'flex-start' }}
              disabled={!service || !dealer || !date || !time}>
              {t('servicePage.submitBtn')}
            </button>
          </form>

          {/* Sidebar */}
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '24px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '18px' }}>
                {t('servicePage.howTitle')}
              </div>
              {/* HOW_ITEMS — переменная items, не t */}
              {HOW_ITEMS.map(([num, text]) => (
                <div key={num} style={{ display: 'flex', gap: '12px', marginBottom: '14px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--accent)', width: '20px', flexShrink: 0 }}>{num}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.5' }}>{text}</div>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--surface3)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '20px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '10px' }}>
                {t('servicePage.emergencyTitle')}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-sec)', marginBottom: '8px' }}>{t('servicePage.emergencyDesc')}</div>
              <a href="tel:+77000000000" style={{ fontSize: '24px', color: 'var(--accent)', textDecoration: 'none', display: 'block' }}>
                +7 700 000 00 00
              </a>
              <div style={{ fontSize: '11px', color: 'var(--text-sec)', marginTop: '3px' }}>{t('servicePage.emergencyHours')}</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:1024px){
          div[style*="gridTemplateColumns: '1fr 320px'"]{grid-template-columns:1fr!important;}
          div[style*="position: sticky"]{position:relative!important;top:auto!important;}
        }
        @media(max-width:768px){
          .container{padding-left:20px!important;padding-right:20px!important;}
          div[style*="gridTemplateColumns: 'repeat(2, 1fr)'"]{grid-template-columns:1fr!important;}
        }
      `}</style>
    </div>
  );
}

function Section({ label, title, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--accent)', flexShrink: 0 }}>
          {label}
        </div>
        <div style={{ fontSize: '20px', fontWeight: 300 }}>{title}</div>
      </div>
      {children}
    </div>
  );
}
