import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getModelById, models, formatPrice } from '../data/models';
import { useAuth } from '../hooks/useAuth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// DEALERS moved inside component

export default function BookingPage() {
  const { t, i18n } = useTranslation();

  const DEALERS = [
    { id: 'd1', name: t('dealers.bk_rozybakieva'),  address: t('dealers.bk_rozybakievaAddr'),  type: t('dealers.typeSales') },
    { id: 'd2', name: t('dealers.bk_dostyk'),        address: t('dealers.bk_dostykAddr'),        type: t('dealers.typeSales') },
    { id: 'd3', name: t('dealers.bk_timiryazeva'),   address: t('dealers.bk_timiryazevaAddr'),   type: t('dealers.typeSales') },
    { id: 'd4', name: t('dealers.bk_nazarbayeva'),   address: t('dealers.bk_nazarbayevaAddr'),   type: t('dealers.typeSales') },
  ];

  const lang = (i18n.language||'ru').split('-')[0];
  const [params]        = useSearchParams();
  const { user }        = useAuth();
  const [step,      setStep]   = useState(1);
  const [modelId,   setModelId]  = useState(params.get('model') || 's5');
  const [dealer,    setDealer]   = useState('');
  const [payType,   setPayType]  = useState('deposit');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name:    user?.displayName || '',
    phone:   user?.phone       || '',
    email:   user?.email       || '',
    comment: '',
  });

  const model   = getModelById(modelId);
  const DEPOSIT = 500_000;

  const handleSubmit = async () => {
    try {
      await addDoc(collection(db, 'bookings'), {
        uid:       user?.uid    || null,
        modelId,
        modelName: model?.name  || modelId,
        dealerId:  dealer,
        dealerName: DEALERS.find(d => d.id === dealer)?.name || '',
        payType,
        name:      form.name,
        phone:     form.phone,
        email:     form.email,
        comment:   form.comment,
        status:    'pending',
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      console.error('Booking save error:', e);
    }
    setSubmitted(true);
  };

  if (submitted) return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '460px', padding: '0 24px' }}>
        <div style={{ width: '60px', height: '60px', border: '1px solid var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px', color: 'var(--accent)', fontSize: '22px' }}>✓</div>
        <h2 style={{ fontSize: '36px', fontWeight: 300, marginBottom: '12px' }}>{t('bookingPage.success')}</h2>
        <div style={{ fontSize: '18px', color: 'var(--accent)', marginBottom: '16px', fontWeight: 600, letterSpacing: '1px' }}>
          KM-BK-{Date.now().toString().slice(-6)}
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '32px' }}>
          {t('bookingPage.successNote')}
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <Link to="/account" className="btn-primary">{t('bookingPage.toAccount')}</Link>
          <Link to="/models"  className="btn-ghost">{t('bookingPage.otherModels')}</Link>
        </div>
      </div>
    </div>
  );

  const STEPS = [t('bookingPage.stepModel'), t('bookingPage.stepDealer'), t('bookingPage.stepContacts'), t('bookingPage.stepConfirm')];

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '60px 0 48px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '14px' }}>KM Connect</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300 }}>{t('bookingPage.title')}</h1>
        </div>
      </div>

      {/* Step progress */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '18px 0' }}>
        <div className="container" style={{ display: 'flex', gap: '0' }}>
          {STEPS.map((label, i) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%',
                  border: '1px solid', borderColor: step > i+1 ? 'var(--accent)' : step === i+1 ? 'var(--accent)' : 'var(--border)',
                  background: step > i+1 ? 'var(--accent)' : step === i+1 ? 'rgba(200,169,110,0.12)' : 'transparent',
                  color: step > i+1 ? 'var(--bg)' : step === i+1 ? 'var(--accent)' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700,
                  marginBottom: '5px', transition: 'var(--t)',
                }}>
                  {step > i+1 ? '✓' : i+1}
                </div>
                <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', color: step >= i+1 ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {label}
                </div>
              </div>
              {i < 3 && <div style={{ flex: 2, height: '1px', background: step > i+1 ? 'var(--accent)' : 'var(--border)', transition: 'var(--t)' }} />}
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: '52px 48px 80px', maxWidth: '800px' }}>
        {/* STEP 1 */}
        {step === 1 && (
          <StepSection title={t('bookingPage.chooseModel')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
              {models.map(m => (
                <button key={m.id} onClick={() => setModelId(m.id)} style={{
                  border: '1px solid', borderColor: modelId === m.id ? 'var(--accent)' : 'var(--border)',
                  background: modelId === m.id ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                  borderRadius: 'var(--r-md)', padding: '16px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '16px', transition: 'var(--t)', textAlign: 'left',
                }}>
                  <div style={{ width: '80px', height: '50px', backgroundImage: `url(${m.image})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 'var(--r-xs)', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '20px', fontWeight: 400 }}>{m.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{m.class} — {m.segment}</div>
                  </div>
                  <div style={{ fontSize: '18px', color: 'var(--accent)', whiteSpace: 'nowrap' }}>{m.priceLabel}</div>
                </button>
              ))}
            </div>
            <button className="btn-primary btn-lg" onClick={() => setStep(2)}>{t('bookingPage.btnNext')}</button>
          </StepSection>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <StepSection title={t('bookingPage.chooseDealer')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '36px' }}>
              {DEALERS.map(d => (
                <button key={d.id} onClick={() => setDealer(d.id)} style={{
                  border: '1px solid', borderColor: dealer === d.id ? 'var(--accent)' : 'var(--border)',
                  background: dealer === d.id ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                  borderRadius: 'var(--r-md)', padding: '18px', cursor: 'pointer', textAlign: 'left', transition: 'var(--t)',
                }}>
                  <div style={{ fontSize: '18px', fontWeight: 400, marginBottom: '4px', color: 'var(--text)' }}>{d.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-sec)' }}>{d.address} · {d.type}</div>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-ghost" onClick={() => setStep(1)}>{t('bookingPage.btnBack')}</button>
              <button className="btn-primary" onClick={() => setStep(3)} disabled={!dealer}>{t('bookingPage.btnNext')}</button>
            </div>
          </StepSection>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <StepSection title={t('bookingPage.contactData')}>
            <div style={{ display: 'grid', gap: '16px', marginBottom: '32px' }}>
              {[
                ['name',    t('bookingPage.fieldName'),   'text',  t('bookingPage.placeholderName')],
                ['phone',   t('bookingPage.fieldPhone'),   'tel',   '+7 700 000 00 00'],
                ['email',   t('bookingPage.fieldEmail'),            'email', 'email@example.com'],
              ].map(([k, l, typ, ph]) => (
                <div key={k} className="form-group">
                  <label className="form-label">{l}</label>
                  <input type={typ} value={form[k]} onChange={e => setForm({...form, [k]: e.target.value})} placeholder={ph} className="form-input" required />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">{t('bookingPage.fieldComment')}</label>
                <textarea value={form.comment} onChange={e => setForm({...form, comment: e.target.value})} className="form-input" rows={3} placeholder={t('bookingPage.placeholderComment')} style={{ resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-ghost" onClick={() => setStep(2)}>{t('bookingPage.btnBack')}</button>
              <button className="btn-primary" onClick={() => setStep(4)} disabled={!form.name || !form.phone}>{t('bookingPage.btnNext')}</button>
            </div>
          </StepSection>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <StepSection title={t('bookingPage.stepConfirm')}>
            <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '20px', marginBottom: '28px' }}>
              {[
                [t('bookingPage.rowCar'),        model?.name],
                [t('bookingPage.rowDealer'),   DEALERS.find(d => d.id === dealer)?.name],
                [t('bookingPage.rowBuyer'),        form.name],
                [t('bookingPage.rowPhone'),           form.phone],
                [t('bookingPage.fieldEmail'),             form.email],
              ].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{l}</span>
                  <span style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="form-group" style={{ marginBottom: '28px' }}>
              <label className="form-label">Тип оплаты</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                {[['deposit',t('bookingPage.payDeposit', {amount: formatPrice(DEPOSIT, lang)})],['full',t('bookingPage.payFull')]].map(([id, l]) => (
                  <button key={id} onClick={() => setPayType(id)} style={{
                    flex: 1, padding: '11px', fontSize: '11px', fontWeight: 600,
                    background: payType === id ? 'var(--accent)' : 'var(--surface2)',
                    color:      payType === id ? 'var(--bg)' : 'var(--text-sec)',
                    border: '1px solid', borderColor: payType === id ? 'var(--accent)' : 'var(--border)',
                    borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                  }}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-ghost" onClick={() => setStep(3)}>{t('bookingPage.btnBack')}</button>
              <button className="btn-primary btn-lg" onClick={handleSubmit} style={{ flex: 1, justifyContent: 'center' }}>{t('bookingPage.btnConfirm')}</button>
            </div>
          </StepSection>
        )}
      </div>
      <style>{`@media(max-width:768px){.container{padding-left:20px!important;padding-right:20px!important;}}`}</style>
    </div>
  );
}

function StepSection({ title, children }) {
  return (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 300, marginBottom: '28px' }}>{title}</h2>
      {children}
    </div>
  );
}
