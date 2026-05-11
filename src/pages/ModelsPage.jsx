import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { models, formatPrice } from '../data/models';
import { trModelClass, trModelTagline, trModelBadge, trModelDrive } from '../utils/modelI18n';

const FILTERS = [
  { id: 'all',   labelKey: 'modelsPage.filterAll' },
  { id: 'sedan', labelKey: 'modelsPage.filterSedan' },
  { id: 'suv',   labelKey: 'modelsPage.filterSuv' },
  { id: 'prime', labelKey: 'modelsPage.filterPrime' },
];

export default function ModelsPage() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [sort, setSort]     = useState('default');

  const filtered = models.filter(m => {
    if (filter === 'all')   return true;
    if (filter === 'suv')   return m.segment === 'Кроссовер';
    if (filter === 'prime') return m.segment === 'KM Prime';
    return m.segment.toLowerCase().includes('седан') || m.segment.toLowerCase().includes('sedan');
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc')  return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '80px 0 56px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '16px' }}>Kassenov Motors</div>
          <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, lineHeight: 1.0 }}>
            {t('modelsPage.title')}
          </h1>
        </div>
      </div>

      {/* Filters bar */}
      <div style={{
        position: 'sticky', top: '0', zIndex: 50,
        background: 'rgba(10,10,12,0.96)', backdropFilter: 'blur(24px)',
        borderBottom: '1px solid var(--border)', padding: '14px 0',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {FILTERS.map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)} style={{
                padding: '7px 18px', fontSize: '10px', fontWeight: 600,
                letterSpacing: '1.2px', textTransform: 'uppercase',
                background: filter === f.id ? 'var(--accent)' : 'transparent',
                color:      filter === f.id ? 'var(--bg)' : 'var(--text-dim)',
                border: '1px solid', borderRadius: 'var(--r-sm)',
                borderColor: filter === f.id ? 'var(--accent)' : 'var(--border)',
                cursor: 'pointer', transition: 'var(--t)',
              }}>
                {t(f.labelKey)}
              </button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className="form-input" style={{ width: 'auto', minWidth: '200px', padding: '7px 36px 7px 14px' }}>
            <option value="default">{t('modelsPage.sortDefault')}</option>
            <option value="price-asc">{t('modelsPage.sortPriceAsc')}</option>
            <option value="price-desc">{t('modelsPage.sortPriceDesc')}</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="container" style={{ padding: '56px 48px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', alignItems: 'stretch' }}>
          {sorted.map(model => <ModelCard key={model.id} model={model} />)}
        </div>
      </div>

      <style>{`
  @media(max-width:1024px){
    div[style*="repeat(3, 1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
  }
  @media(max-width:640px){
    div[style*="repeat(3, 1fr)"]{grid-template-columns:1fr!important;}
    .container{padding-left:20px!important;padding-right:20px!important;}
  }
`}</style>
    </div>
  );
}

function ModelCard({ model }) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface2)',
        border: '1px solid', borderColor: hovered ? 'var(--border2)' : 'var(--border)',
        transition: 'border-color var(--t)',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${model.image})`, backgroundSize: 'cover', backgroundPosition: 'center',
          transform: hovered ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.7s ease',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,15,18,0.7), transparent)' }} />
        {model.badge && <div className="badge badge-gold" style={{ position: 'absolute', top: '14px', left: '14px' }}>{trModelBadge(t, model)}</div>}
        {model.isExclusive && <div className="badge badge-gold" style={{ position: 'absolute', top: '14px', right: '14px' }}>KM PRIME</div>}
      </div>

      {/* Body */}
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '4px' }}>
              {trModelClass(t, model)}
            </div>
            <h3 style={{ fontSize: '26px', fontWeight: 400, lineHeight: 1 }}>{model.name}</h3>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '1px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '3px' }}>{t('modelsPage.from')}</div>
            <div style={{ fontSize: '18px', color: 'var(--accent)' }}>{formatPrice(model.price)}</div>
          </div>
        </div>

        <p style={{ fontSize: '14px', fontStyle: 'italic', color: 'var(--text-sec)', marginBottom: '18px', lineHeight: '1.5', flexGrow: 1 }}>
          {trModelTagline(t, model)}
        </p>

        {/* Mini specs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'var(--border)', marginBottom: '20px' }}>
          {[
            [model.specs.engine.split('/')[0]?.trim(), t('modelsPage.engine')],
            [model.specs.acceleration, t('modelsPage.accel')],
            [trModelDrive(t, model), t('modelsPage.drive')],
          ].map(([v, l]) => (
            <div key={l} style={{ background: 'var(--surface3)', padding: '10px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', fontWeight: 400, marginBottom: '2px' }}>{v}</div>
              <div style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '4px' }}>
          <Link to={`/models/${model.id}`} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>{t('modelsPage.more')}</Link>
          <Link to={`/configurator?model=${model.id}`} className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>{t('modelsPage.configure')}</Link>
        </div>
      </div>
    </div>
  );
}
