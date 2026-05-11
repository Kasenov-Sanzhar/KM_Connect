import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { models } from '../data/models';
import { trModelClass, trModelTagline, trModelBadge, trModelDrive, trModelSegment } from '../utils/modelI18n';
import KmJaqinSilhouette from '../components/KmJaqinSilhouette';

// ─── Hero ───
function Hero() {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const featured = [models[3], models[2], models[1]]; // Jaqin, Maya, S5

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => setActive(p => (p + 1) % featured.length), 7000);
    return () => clearInterval(t);
  }, []);

  const car = featured[active];

  return (
    <section style={{ position: 'relative', height: '100vh', minHeight: '680px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
      {/* Backgrounds */}
      {featured.map((m, i) => (
        <div key={m.id} style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${m.image})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: i === active ? 1 : 0,
          transition: 'opacity 1.4s ease',
        }} />
      ))}

      {/* Gradient — снизу для текста */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(10,10,12,1) 0%, rgba(10,10,12,0.6) 45%, rgba(10,10,12,0.1) 80%, rgba(10,10,12,0.0) 100%)',
      }} />
      {/* Gradient — сверху для читаемости navbar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '140px',
        background: 'linear-gradient(to bottom, rgba(10,10,12,0.7) 0%, rgba(10,10,12,0) 100%)',
      }} />

      {/* Vertical progress indicators */}
      <div style={{
        position: 'absolute', left: '48px', top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', gap: '8px',
      }}>
        {featured.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            width: '1px',
            height: i === active ? '48px' : '18px',
            background: i === active ? 'var(--accent)' : 'var(--border2)',
            border: 'none', padding: 0, cursor: 'pointer',
            transition: 'all 0.4s ease',
          }} />
        ))}
      </div>

      {/* Content */}
      <div className="container" style={{ position: 'relative', paddingBottom: '80px', width: '100%' }}>
        <div style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(24px)',
          transition: 'all 0.9s ease 0.1s',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>
            {trModelClass(t, car)}
          </div>

          <h1 style={{            fontSize: 'clamp(52px, 9vw, 100px)',
            fontWeight: 300, lineHeight: 1.0, letterSpacing: '-0.01em',
            marginBottom: '12px',
          }}>
            {car.name}
          </h1>

          <p style={{            fontSize: 'clamp(16px, 2vw, 22px)', fontStyle: 'italic',
            color: 'var(--text-sec)', fontWeight: 300,
            marginBottom: '36px', maxWidth: '480px',
          }}>
            {trModelTagline(t, car)}
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to={`/models/${car.id}`} className="btn-primary btn-lg">
              {t('home.more')}
            </Link>
            <Link to={`/configurator?model=${car.id}`} className="btn-ghost btn-lg">
              {t('home.configure')}
            </Link>
          </div>
        </div>

        {/* Live specs */}
        <div style={{
          position: 'absolute', right: '48px', bottom: '80px',
          display: 'flex', flexDirection: 'column', gap: '18px', textAlign: 'right',
          opacity: mounted ? 1 : 0, transition: 'opacity 0.9s ease 0.3s',
          padding: '16px 20px',
          background: 'rgba(10,10,12,0.45)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 'var(--r-md)',
          border: '1px solid rgba(200,169,110,0.12)',
        }}>
          {[
            [t(`modelsMeta.${car.id}.specs.engine`, { defaultValue: car.specs.engine }).split('/')[1]?.trim() || '—', t('home.specPower')],
            [t(`modelsMeta.${car.id}.specs.acceleration`, { defaultValue: car.specs.acceleration }), t('modelsPage.accel')],
            [trModelDrive(t, car), t('home.specDrive')],
          ].map(([val, label]) => (
            <div key={label}>
              <div style={{ fontSize: '9px', fontWeight: 500, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '2px' }}>
                {label}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 400, color: 'var(--text)' }}>
                {val}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
      }}>
        <div style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '2px', color: 'var(--text-muted)' }}>{t('home.scroll')}</div>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          animation: 'pulseAccent 2s infinite',
        }} />
      </div>
    </section>
  );
}

// ─── Stats ───
function Stats() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: '0', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
          {[
            ['2024', t('home.statYear')],
            ['6', t('home.statModels')],
            [t('home.spec7y'), t('home.statWarranty')],
            ['150 000', t('home.statKm')],
          ].map(([num, label]) => (
            <div key={label} style={{
              padding: '40px 32px', textAlign: 'center',
              borderRight: '1px solid var(--border)',
            }}>
              <div style={{ fontSize: '44px', fontWeight: 300, color: 'var(--accent)', lineHeight: 1, marginBottom: '6px' }}>
                {num}
              </div>
              <div style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Models Grid ───
function ModelsPreview() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: '120px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px' }}>
          <div>
            <div className="section-label" style={{ marginBottom: '14px' }}>{t('home.modelsLineup', { defaultValue: t('nav.models') })}</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 300, lineHeight: 1.1 }}>
              {t('home.modelsHeadline')}<br />
              <em style={{ color: 'var(--accent)' }}>{t('home.modelsHeadlineSub')}</em>
            </h2>
          </div>
          <Link to="/models" className="btn-outline">{t('home.allModels')}</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
          {models.slice(0, 6).map((model, i) => (
            <ModelCard key={model.id} model={model} tall={i === 0 || i === 5} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ModelCard({ model, tall }) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={`/models/${model.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block', position: 'relative', overflow: 'hidden',
        aspectRatio: tall ? '3/4' : '4/3',
        textDecoration: 'none', cursor: 'pointer',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url(${model.image})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        transform: hovered ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(to top, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.2) 60%)'
          : 'linear-gradient(to top, rgba(10,10,12,0.8) 0%, rgba(10,10,12,0.05) 60%)',
        transition: 'background 0.4s',
      }} />

      {model.badge && (
        <div className="badge badge-gold" style={{ position: 'absolute', top: '14px', left: '14px' }}>
          {trModelBadge(t, model)}
        </div>
      )}
      {model.isExclusive && (
        <div className="badge badge-gold" style={{ position: 'absolute', top: '14px', right: '14px' }}>
          KM PRIME
        </div>
      )}

      <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
        <div style={{ fontSize: '9px', fontWeight: 500, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '4px' }}>
          {trModelClass(t, model)}
        </div>
        <div style={{ fontSize: '22px', fontWeight: 400, color: 'var(--text)' }}>
          {model.name}
        </div>
        <div style={{ fontSize: '16px', color: 'var(--accent)',
          opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          transition: 'all 0.3s', marginTop: '2px',
        }}>
          {model.priceLabel}
        </div>
      </div>
    </Link>
  );
}

// ─── Car Showcase (SVG) ───
function CarShowcase() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: '100px 0', background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <div className="section-label" style={{ marginBottom: '20px' }}>{t('home.showcaseLabel')}</div>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 300, lineHeight: 1.1, marginBottom: '20px' }}>
              {t('home.showcaseTitle1')}<br />
              <em style={{ color: 'var(--accent)' }}>{t('home.showcaseTitle2')}</em>
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '32px', maxWidth: '380px' }}>
              {t('home.showcaseDesc')}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link to="/models/jaqin" className="btn-primary">{t('home.more')}</Link>
              <Link to="/configurator?model=jaqin" className="btn-ghost">{t('home.configure')}</Link>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Glow */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '400px', height: '200px',
              background: 'radial-gradient(ellipse, rgba(200,169,110,0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <KmJaqinSilhouette style={{ width: '100%', height: 'auto', position: 'relative' }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          section div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─── Ecosystem ───
function Ecosystem() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: '120px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>{t('home.ecosystemLabel', { defaultValue: 'KM Ecosystem' })}</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, lineHeight: 1.1 }}>
            {t('home.ecosystemTitle')}<br />
            <em style={{ color: 'var(--accent)' }}>{t('home.ecosystemSub')}</em>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
          {/* KM Connect */}
          <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', padding: '40px' }}>
            <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.8px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '12px' }}>
              WEB
            </div>
            <div style={{ fontSize: '28px', fontWeight: 400, marginBottom: '8px' }}>
              KM <span style={{ color: 'var(--accent)' }}>Connect</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '28px' }}>
              {t('home.connectDesc')}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[t('home.feat1'), t('home.feat2'), t('home.feat3'), t('home.feat4')].map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13px', color: 'var(--text-sec)' }}>
                  <span style={{ color: 'var(--success)', fontSize: '11px' }}>✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* KM Drive */}
          <div style={{ background: 'var(--surface3)', border: '1px solid var(--border)', padding: '40px' }}>
            <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.8px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '12px' }}>
              MOBILE
            </div>
            <div style={{ fontSize: '28px', fontWeight: 400, marginBottom: '8px' }}>
              KM <span style={{ color: 'var(--accent)' }}>Drive</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '28px' }}>
              {t('home.driveDesc')}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[t('home.feat5'), t('home.feat6'), t('home.feat7'), t('home.feat8')].map(f => (
                <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13px', color: 'var(--text-sec)' }}>
                  <span style={{ color: 'var(--success)', fontSize: '11px' }}>✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            {t('home.kmIdNote')}
          </p>
          <Link to="/auth" className="btn-primary btn-lg">
            {t('home.createId')}
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── CTA ───
function CTA() {
  const { t } = useTranslation();
  return (
    <section style={{ padding: '100px 0', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>KM Connect</div>
        <h2 style={{ fontSize: 'clamp(30px, 5vw, 60px)', fontWeight: 300, lineHeight: 1.1, marginBottom: '20px' }}>
          {t('configurator.title')}<br />
          <em style={{ color: 'var(--accent)' }}>{t('home.ctaTagline')}</em>
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-sec)', maxWidth: '460px', margin: '0 auto 40px', lineHeight: '1.8' }}>
          {t('home.ctaDesc')}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/configurator" className="btn-primary btn-lg">{t('nav.configurator')}</Link>
          <Link to="/test-drive" className="btn-ghost btn-lg">{t('nav.testDrive')}</Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ModelsPreview />
      <CarShowcase />
      <Ecosystem />
      <CTA />
    </>
  );
}
