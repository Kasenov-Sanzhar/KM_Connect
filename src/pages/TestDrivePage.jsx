import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { models, getModelById } from '../data/models';
import { useAuth } from '../hooks/useAuth';
import { trModelClass } from '../utils/modelI18n';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// DEALERS moved inside component
const TIMES = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00'];

function getNext14Days() {
  return Array.from({length: 14}, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i + 1); return d;
  }).filter(d => d.getDay() !== 0);
}

export default function TestDrivePage() {
  const { t, i18n } = useTranslation();

  const DEALERS = [
    { id: 'd1', name: t('dealers.td_rozybakieva'), address: t('dealers.td_rozybakievaAddr'), hours: `${t('dealers.monSun')} 09:00–20:00` },
    { id: 'd2', name: t('dealers.td_dostyk'),       address: t('dealers.td_dostykAddr'),       hours: `${t('dealers.monSat')} 08:00–19:00` },
    { id: 'd3', name: t('dealers.td_timiryazeva'),  address: t('dealers.td_timiryazevaAddr'),  hours: `${t('dealers.monSun')} 10:00–21:00` },
    { id: 'd4', name: t('dealers.td_nazarbayeva'),  address: t('dealers.td_nazarbayevaAddr'),  hours: `${t('dealers.monSun')} 09:00–20:00` },
  ];

  const [params]   = useSearchParams();
  const { user }   = useAuth();
  const [modelId,  setModelId]  = useState(params.get('model') || 's5');
  const [dealer,   setDealer]   = useState('');
  const [date,     setDate]     = useState(null);
  const [time,     setTime]     = useState('');
  const [form, setForm] = useState({
    name:       user?.displayName || '',
    phone:      user?.phone       || '',
    email:      user?.email       || '',
    license:    '',
    experience: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const days = getNext14Days();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'test_drives'), {
        uid:        user?.uid  || null,
        modelId,
        modelName:  getModelById(modelId)?.name || modelId,
        dealerId:   dealer,
        dealerName: DEALERS.find(d => d.id === dealer)?.name || '',
        date:       date ? date.toISOString() : null,
        time,
        name:       form.name,
        phone:      form.phone,
        email:      form.email,
        license:    form.license,
        experience: form.experience,
        status:     'pending',
        createdAt:  serverTimestamp(),
      });
    } catch (e) {
      console.error('TestDrive save error:', e);
    }
    setSubmitted(true);
  };

  if (submitted) {
    const m = getModelById(modelId);
    return (
      <div style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '460px', padding: '0 24px' }}>
          <div style={{ width: '60px', height: '60px', border: '1px solid var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', color: 'var(--accent)', fontSize: '22px' }}>✓</div>
          <h2 style={{ fontSize: '36px', fontWeight: 300, marginBottom: '12px' }}>{t('testDrivePage.success')}</h2>
          <p style={{ color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '8px', fontSize: '18px' }}>
            {m?.name} — {date && new Intl.DateTimeFormat('ru-KZ', {day:'numeric',month:'long'}).format(date)} в {time}
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '32px' }}>Подтверждение на {form.email || t('testDrivePage.emailFallback')}. Не забудьте ВУ.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <Link to="/account" className="btn-primary">{t('testDrivePage.toOrders')}</Link>
            <Link to="/models"  className="btn-ghost">{t('testDrivePage.otherModels')}</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      <div style={{ padding: '72px 0 52px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '14px' }}>KM Connect</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300 }}>{t('testDrivePage.title')}</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="container" style={{ padding: '52px 48px 80px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '56px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>

              {/* 1. Model */}
              <Section label="1" title={t('testDrivePage.stepCar')}>
                <select value={modelId} onChange={e => setModelId(e.target.value)} className="form-input">
                  {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              </Section>

              {/* 2. Dealer */}
              <Section label="2" title={t('testDrivePage.stepDealer')}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {DEALERS.map(d => (
                    <button type="button" key={d.id} onClick={() => setDealer(d.id)} style={{
                      border: '1px solid', borderColor: dealer === d.id ? 'var(--accent)' : 'var(--border)',
                      background: dealer === d.id ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                      borderRadius: 'var(--r-sm)', padding: '14px 16px',
                      cursor: 'pointer', textAlign: 'left', transition: 'var(--t)',
                    }}>
                      <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px', color: 'var(--text)' }}>{d.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-sec)' }}>{d.address} · {d.hours}</div>
                    </button>
                  ))}
                </div>
              </Section>

              {/* 3. Date */}
              <Section label="3" title={t('testDrivePage.stepDate')}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' }}>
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
                          {new Intl.DateTimeFormat('ru',{weekday:'short'}).format(d)}
                        </div>
                        <div style={{ fontSize: '18px', fontWeight: 400 }}>{d.getDate()}</div>
                      </button>
                    );
                  })}
                </div>
              </Section>

              {/* 4. Time */}
              {date && (
                <Section label="4" title={t('testDrivePage.stepTime')}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {TIMES.map(tv => (
                      <button type="button" key={tv} onClick={() => setTime(tv)} style={{
                        padding: '9px 16px', fontSize: '12px', fontWeight: 600,
                        background: time === tv ? 'var(--accent)' : 'var(--surface2)',
                        color:      time === tv ? 'var(--bg)' : 'var(--text-sec)',
                        border: '1px solid', borderColor: time === tv ? 'var(--accent)' : 'var(--border)',
                        borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                      }}>{tv}</button>
                    ))}
                  </div>
                </Section>
              )}

              {/* 5. Personal */}
              <Section label="5" title={t('testDrivePage.stepPersonal')}>
                <div style={{ display: 'grid', gap: '14px' }}>
                  {[
                    ['name',       t('testDrivePage.fieldName'),      'text',  t('authPage.placeholder'), true],
                    ['phone',      t('testDrivePage.fieldPhone'),             'tel',   '+7 700 000 00 00',  true],
                    ['email',      t('testDrivePage.fieldEmail'),               'email', 'email@example.com', false],
                    ['license',    t('testDrivePage.fieldLicense'),   'text',  'KZ 123456',         true],
                    ['experience', t('testDrivePage.fieldExperience'),       'text',  t('testDrivePage.fieldExperience'),             false],
                  ].map(([k, l, typ, ph, req]) => (
                    <div key={k} className="form-group">
                      <label className="form-label">{l}</label>
                      <input type={typ} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} placeholder={ph} className="form-input" required={req} />
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            {/* Sidebar */}
            <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '24px' }}>
                <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>
                  {t('testDrivePage.summaryTitle')}
                </div>
                {(() => {
                  const m = getModelById(modelId);
                  const d = DEALERS.find(x => x.id === dealer);
                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {m && (
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <div style={{ width: '56px', height: '36px', backgroundImage: `url(${m.image})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 'var(--r-xs)', flexShrink: 0 }} />
                          <div>
                            <div style={{ fontSize: '18px' }}>{m.name}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{trModelClass(t, m)}</div>
                          </div>
                        </div>
                      )}
                      {d && (
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px', fontSize: '13px' }}>
                          <div style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '3px' }}>{t('testDrivePage.summaryLocation')}</div>
                          <div style={{ fontWeight: 500 }}>{d.name}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-sec)', marginTop: '1px' }}>{d.address}</div>
                        </div>
                      )}
                      {date && time && (
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                          <div style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{t('testDrivePage.summaryDateTime')}</div>
                          <div style={{ fontSize: '18px' }}>
                            {new Intl.DateTimeFormat(i18n.language,{day:'numeric',month:'long',weekday:'long'}).format(date)}
                          </div>
                          <div style={{ fontSize: '22px', color: 'var(--accent)' }}>{time}</div>
                        </div>
                      )}
                    </div>
                  );
                })()}
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}
                  disabled={!dealer || !date || !time || !form.name || !form.phone || !form.license}
                >
                  {t('testDrivePage.submitBtn')}
                </button>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '10px', textAlign: 'center', lineHeight: '1.6' }}>
                  {t('testDrivePage.freeNote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>

      <style>{`
        @media(max-width:1024px){
          div[style*="gridTemplateColumns: '1fr 340px'"]{grid-template-columns:1fr!important;}
          div[style*="position: sticky"]{position:relative!important;top:auto!important;}
        }
        @media(max-width:768px){
          .container{padding-left:20px!important;padding-right:20px!important;}
          div[style*="gridTemplateColumns: 'repeat(7, 1fr)'"]{grid-template-columns:repeat(5,1fr)!important;}
        }
      `}</style>
    </div>
  );
}

function Section({ label, title, children }) {
  return ( // i18n handled by caller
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
