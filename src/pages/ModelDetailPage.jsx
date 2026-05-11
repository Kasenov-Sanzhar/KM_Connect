import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getModelById, formatPrice } from '../data/models';

export default function ModelDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const model = getModelById(id);
  const [activeColor, setActiveColor] = useState(0);
  const [activeImg,   setActiveImg]   = useState(0);

  if (!model) return (
    <div style={{ paddingTop: '200px', textAlign: 'center', minHeight: '100vh' }}>
      <div style={{ fontSize: '64px', fontWeight: 300, color: 'var(--accent)' }}>404</div>
      <p style={{ color: 'var(--text-sec)', marginTop: '12px' }}>Модель не найдена</p>
      <Link to="/models" className="btn-ghost" style={{ marginTop: '32px', display: 'inline-flex' }}>← Все модели</Link>
    </div>
  );

  const heroImg = model.colors[activeColor]?.image || model.images[activeImg];

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ position: 'relative', height: '72vh', minHeight: '520px', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center',
          transition: 'background-image 0.5s ease',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg) 0%, rgba(10,10,12,0.35) 60%)' }} />

        {/* Breadcrumb */}
        <div className="container" style={{ position: 'relative', paddingTop: '28px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '10px', fontWeight: 500, letterSpacing: '0.8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>{t('modelDetail.home')}</Link>
            <span>/</span>
            <Link to="/models" style={{ color: 'inherit', textDecoration: 'none' }}>{t('modelDetail.models')}</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent)' }}>{model.name}</span>
          </div>
        </div>

        {/* Title */}
        <div className="container" style={{ position: 'absolute', bottom: '52px' }}>
          <div className="section-label" style={{ marginBottom: '10px' }}>{trModelClass(t, model)}</div>
          <h1 style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 300, lineHeight: 1.0, letterSpacing: '-0.01em' }}>
            {model.name}
          </h1>
          <p style={{ fontSize: '20px', fontStyle: 'italic', color: 'var(--text-sec)', marginTop: '10px', fontWeight: 300 }}>
            {trModelTagline(t, model)}
          </p>
        </div>
      </div>

      {/* Color strip */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '18px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Цвет:
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {model.colors.map((c, i) => (
              <button key={i} onClick={() => setActiveColor(i)} title={c.name} style={{
                width: '26px', height: '26px', borderRadius: '50%', background: c.hex,
                border: '2px solid', borderColor: activeColor === i ? 'var(--accent)' : 'transparent',
                outline: activeColor === i ? '1px solid var(--accent)' : 'none', outlineOffset: '3px',
                cursor: 'pointer', transition: 'var(--t)', boxShadow: '0 0 0 1px rgba(255,255,255,0.08)',
              }} />
            ))}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-sec)' }}>
            {model.colors[activeColor]?.name}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container" style={{ padding: '72px 48px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '72px', alignItems: 'start' }}>

          {/* Left */}
          <div>
            {/* Specs table */}
            <div className="section-label" style={{ marginBottom: '28px' }}>{t('modelDetail.specs')}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)', marginBottom: '48px' }}>
              {[
                [t('modelDetail.specEngine'),             model.specs.engine],
                [t('modelDetail.specDrive'),                trModelDrive(t, model)],
                [t('modelDetail.specTransmission'),       model.specs.transmission],
                [t('modelDetail.specAccel'),     model.specs.acceleration],
                [t('modelDetail.specTopSpeed'),        model.specs.topSpeed],
                [t('modelDetail.specFuel'),        model.specs.fuel],
                [t('modelDetail.specLength'),                 model.specs.length],
                [t('modelDetail.specWheelbase'),         model.specs.wheelbase],
                [t('modelDetail.specWeight'),     model.specs.weight],
                [t('modelDetail.warranty'),              model.specs.warranty],
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--surface2)', padding: '18px 20px' }}>
                  <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{k}</div>
                  <div style={{ fontSize: '17px', fontWeight: 400 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Gallery */}
            <div className="section-label" style={{ marginBottom: '20px' }}>{t('modelDetail.gallery')}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3px' }}>
              {model.images.map((img, i) => (
                <div key={i} onClick={() => setActiveImg(i)} style={{
                  aspectRatio: '16/9', backgroundImage: `url(${img})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  cursor: 'pointer', transition: 'var(--t)',
                  opacity: activeImg === i ? 1 : 0.55,
                  border: activeImg === i ? '1px solid var(--accent)' : '1px solid transparent',
                }} />
              ))}
            </div>
          </div>

          {/* Right sticky */}
          <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Price card */}
            <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '28px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>{t('modelDetail.from')}</div>
              <div style={{ fontSize: '32px', fontWeight: 300, color: 'var(--accent)', marginBottom: '28px' }}>
                {model.priceLabel}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                <Link to={`/configurator?model=${model.id}`} className="btn-primary" style={{ justifyContent: 'center' }}>{t('modelDetail.configure')}</Link>
                <Link to={`/booking?model=${model.id}`}      className="btn-ghost"   style={{ justifyContent: 'center' }}>{t('modelDetail.book')}</Link>
                <Link to={`/test-drive?model=${model.id}`}   className="btn-ghost"   style={{ justifyContent: 'center' }}>{t('modelDetail.testDrive')}</Link>
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[`${t('modelDetail.warranty')} ${model.specs.warranty}`, t('modelDetail.freeDelivery'), t('modelDetail.financing')].map(item => (
                  <div key={item} style={{ display: 'flex', gap: '8px', fontSize: '12px', color: 'var(--text-sec)' }}>
                    <span style={{ color: 'var(--success)' }}>✓</span>{item}
                  </div>
                ))}
              </div>
            </div>

            {/* Credit preview */}
            <div style={{ background: 'var(--surface3)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '20px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '10px' }}>Кредит от</div>
              <div style={{ fontSize: '24px', color: 'var(--text)', marginBottom: '3px' }}>
                {formatPrice(Math.round(model.price / 60))} / мес
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                первый взнос 20%, срок 60 месяцев
              </div>
              <Link to={`/finance?model=${model.id}`} style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.8px', color: 'var(--accent)', textDecoration: 'none' }}>
                Рассчитать точно →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:1024px){
          div[style*="gridTemplateColumns: '1fr 360px'"]{grid-template-columns:1fr!important;}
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
