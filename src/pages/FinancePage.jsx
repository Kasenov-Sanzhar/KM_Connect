import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { models, getModelById, formatPrice } from '../data/models';

export default function FinancePage() {
  const { t } = useTranslation();
  const [params]       = useSearchParams();
  const [modelId, setModelId] = useState(params.get('model') || 's5');
  const [carPrice, setCarPrice] = useState(getModelById(params.get('model') || 's5')?.price || 24_900_000);
  const [down,  setDown]   = useState(20);
  const [term,  setTerm]   = useState(60);
  const [rate,  setRate]   = useState(14.5);
  const [tab,   setTab]    = useState('credit');

  // Trade-in state
  const [tiBrand, setTiBrand]     = useState('');
  const [tiModel, setTiModel]     = useState('');
  const [tiYear,  setTiYear]      = useState(2020);
  const [tiMiles, setTiMiles]     = useState(60000);
  const [tiCond,  setTiCond]      = useState('good');
  const [tiVal,   setTiVal]       = useState(null);
  const [tiCalc,  setTiCalc]      = useState(false);

  const model = getModelById(modelId);
  useEffect(() => { if (model) setCarPrice(model.price); }, [modelId]);

  // Credit math
  const dp       = Math.round(carPrice * down / 100);
  const loan     = carPrice - dp;
  const mr       = rate / 100 / 12;
  const monthly  = mr === 0 ? Math.round(loan / term) : Math.round(loan * mr * Math.pow(1+mr, term) / (Math.pow(1+mr, term) - 1));
  const total    = monthly * term + dp;
  const over     = total - carPrice;

  // Trade-in estimate
  const calcTradeIn = async () => {
    setTiCalc(true);
    await new Promise(r => setTimeout(r, 1100));
    const base  = 9_000_000 - (2024 - tiYear) * 1_400_000;
    const miles = Math.min(tiMiles * 18, 4_500_000);
    const mult  = { excellent: 1.0, good: 0.85, fair: 0.70, poor: 0.55 }[tiCond];
    setTiVal(Math.max(1_000_000, Math.round((base - miles) * mult)));
    setTiCalc(false);
  };

  const TERMS = [12, 24, 36, 48, 60, 72, 84];
  const RATES = [9.0, 11.5, 14.5, 17.0, 19.5];

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '72px 0 52px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '14px' }}>KM Finance</div>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 300 }}>
            {t('financePage.title')}
          </h1>
        </div>
      </div>

      {/* Tab switcher */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex' }}>
          {[['credit',t('financePage.tabCredit')], ['tradein',t('financePage.tabTradeIn')]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              padding: '16px 32px', fontSize: '10px', fontWeight: 600,
              letterSpacing: '1.4px', textTransform: 'uppercase',
              background: 'none', border: 'none',
              borderBottom: '2px solid', borderBottomColor: tab === id ? 'var(--accent)' : 'transparent',
              color: tab === id ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer', transition: 'var(--t)',
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: '56px 48px 80px' }}>
        {/* ── CREDIT ── */}
        {tab === 'credit' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '56px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {/* Model */}
              <div className="form-group">
                <label className="form-label">{t('financePage.modelLabel')}</label>
                <select value={modelId} onChange={e => setModelId(e.target.value)} className="form-input">
                  {models.map(m => <option key={m.id} value={m.id}>{m.name} — {formatPrice(m.price)}</option>)}
                </select>
              </div>

              {/* Price */}
              <div className="form-group">
                <label className="form-label">{t('financePage.priceLabel')}</label>
                <input type="number" value={carPrice} onChange={e => setCarPrice(+e.target.value)} className="form-input" step="100000" />
                <div style={{ fontSize: '22px', color: 'var(--accent)', marginTop: '6px' }}>{formatPrice(carPrice)}</div>
              </div>

              {/* Down payment slider */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label className="form-label">{t('financePage.downLabel')}</label>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>
                    {down}% — {formatPrice(dp)}
                  </span>
                </div>
                <input type="range" min="10" max="90" step="5" value={down} onChange={e => setDown(+e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer', marginTop: '8px', height: '3px' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-muted)' }}>
                  <span>10%</span><span>90%</span>
                </div>
              </div>

              {/* Term */}
              <div className="form-group">
                <label className="form-label">{t('financePage.termLabel')}</label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                  {TERMS.map(tv => (
                    <button key={tv} onClick={() => setTerm(tv)} style={{
                      padding: '7px 14px', fontSize: '11px', fontWeight: 600,
                      background: term === tv ? 'var(--accent)' : 'var(--surface2)',
                      color:      term === tv ? 'var(--bg)' : 'var(--text-sec)',
                      border: '1px solid', borderColor: term === tv ? 'var(--accent)' : 'var(--border)',
                      borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                    }}>{tv} {t('financePage.months')}</button>
                  ))}
                </div>
              </div>

              {/* Rate */}
              <div className="form-group">
                <label className="form-label">{t('financePage.rateLabel')}</label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                  {RATES.map(r => (
                    <button key={r} onClick={() => setRate(r)} style={{
                      padding: '7px 14px', fontSize: '11px', fontWeight: 600,
                      background: rate === r ? 'var(--accent)' : 'var(--surface2)',
                      color:      rate === r ? 'var(--bg)' : 'var(--text-sec)',
                      border: '1px solid', borderColor: rate === r ? 'var(--accent)' : 'var(--border)',
                      borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                    }}>{r}%</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '28px' }}>
                <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>
                  {t('financePage.calcTitle')}
                </div>
                <div style={{ textAlign: 'center', padding: '20px 0', borderBottom: '1px solid var(--border)', marginBottom: '20px' }}>
                  <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    {t('financePage.monthlyLabel')}
                  </div>
                  <div style={{ fontSize: '44px', fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>
                    {formatPrice(monthly)}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>{t('financePage.forMonths', {term: term})}</div>
                </div>

                {[
                  [t('financePage.rowCar'),   formatPrice(carPrice)],
                  [t('financePage.rowDown'),     `${down}% — ${formatPrice(dp)}`],
                  [t('financePage.rowLoan'),    formatPrice(loan)],
                  [t('financePage.rowRate'),           `${rate}% ${t('financePage.unitYear')}`],
                  [t('financePage.rowTerm'),             `${term} ${t('financePage.unitMonth')}`],
                  [t('financePage.rowOverpay'),        formatPrice(over)],
                  [t('financePage.rowTotal'),      formatPrice(total)],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border)', fontSize: '12px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{l}</span>
                    <span style={{ fontWeight: 600, fontSize: '11px' }}>{v}</span>
                  </div>
                ))}

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link to={`/booking?model=${modelId}`} className="btn-primary" style={{ justifyContent: 'center' }}>{t('financePage.btnCredit')}</Link>
                  <Link to={`/test-drive?model=${modelId}`} className="btn-ghost" style={{ justifyContent: 'center' }}>{t('nav.testDrive')}</Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TRADE-IN ── */}
        {tab === 'tradein' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '56px', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '14px', color: 'var(--text-sec)', lineHeight: '1.8', marginBottom: '32px' }}>
                {t('financePage.tiDesc')}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  ['tiBrand', t('financePage.tiBrand'), tiBrand, setTiBrand, 'text', 'Toyota, BMW...'],
                  ['tiModel', t('financePage.tiModel'), tiModel, setTiModel, 'text', 'Camry, X5...'],
                ].map(([k, l, v, set, typ, ph]) => (
                  <div key={k} className="form-group">
                    <label className="form-label">{l}</label>
                    <input type={typ} value={v} onChange={e => set(e.target.value)} placeholder={ph} className="form-input" />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">{t('financePage.tiYear')}</label>
                  <select value={tiYear} onChange={e => setTiYear(+e.target.value)} className="form-input">
                    {Array.from({length: 20}, (_, i) => 2024 - i).map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{t('financePage.tiMiles')}</label>
                  <input type="number" value={tiMiles} onChange={e => setTiMiles(+e.target.value)} className="form-input" step="5000" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">{t('financePage.tiCondition')}</label>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                    {[['excellent',t('financePage.tiExcellent')],['good',t('financePage.tiGood')],['fair',t('financePage.tiFair')],['poor',t('financePage.tiPoor')]].map(([id, l]) => (
                      <button key={id} onClick={() => setTiCond(id)} style={{
                        padding: '7px 14px', fontSize: '11px', fontWeight: 600,
                        background: tiCond === id ? 'var(--accent)' : 'var(--surface2)',
                        color:      tiCond === id ? 'var(--bg)' : 'var(--text-sec)',
                        border: '1px solid', borderColor: tiCond === id ? 'var(--accent)' : 'var(--border)',
                        borderRadius: 'var(--r-sm)', cursor: 'pointer', transition: 'var(--t)',
                      }}>{l}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={calcTradeIn} className="btn-primary btn-lg" style={{ marginTop: '28px' }} disabled={tiCalc}>
                {tiCalc ? t('financePage.tiCalcLoading') : t('financePage.tiCalc')}
              </button>
            </div>

            {/* Trade-in result */}
            <div>
              {tiVal ? (
                <div style={{ background: 'var(--surface2)', border: '1px solid var(--accent)', borderRadius: 'var(--r-lg)', padding: '28px' }}>
                  <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>Оценка автомобиля</div>
                  <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>СТОИМОСТЬ ЗАЧЁТА</div>
                    <div style={{ fontSize: '40px', fontWeight: 300, color: 'var(--accent)' }}>{formatPrice(tiVal)}</div>
                  </div>
                  <div className="divider" style={{ margin: '20px 0' }} />
                  <div className="form-group" style={{ marginBottom: '16px' }}>
                    <label className="form-label">{t('financePage.tiNewCar')}</label>
                    <select value={modelId} onChange={e => setModelId(e.target.value)} className="form-input">
                      {models.map(m => <option key={m.id} value={m.id}>{m.name} — {formatPrice(m.price)}</option>)}
                    </select>
                  </div>
                  {model && (
                    <div style={{ background: 'var(--surface3)', borderRadius: 'var(--r-sm)', padding: '16px', marginBottom: '20px' }}>
                      {[
                        [model.name, formatPrice(model.price), 'var(--text)'],
                        [t('financePage.tabTradeIn'), `−${formatPrice(tiVal)}`, 'var(--success)'],
                      ].map(([l, v, c]) => (
                        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border)', fontSize: '12px' }}>
                          <span style={{ color: 'var(--text-sec)' }}>{l}</span>
                          <span style={{ fontWeight: 600, color: c }}>{v}</span>
                        </div>
                      ))}
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px' }}>
                        <span style={{ fontSize: '14px' }}>К оплате</span>
                        <span style={{ fontSize: '22px', color: 'var(--accent)' }}>
                          {formatPrice(model.price - tiVal)}
                        </span>
                      </div>
                    </div>
                  )}
                  <Link to={`/booking?model=${modelId}&tradein=${tiVal}`} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Записаться на оценку
                  </Link>
                  <div style={{ marginTop: '10px', fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center' }}>
                    Финальная оценка — при осмотре в дилерском центре
                  </div>
                </div>
              ) : (
                <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '56px 40px', textAlign: 'center' }}>
                  <div style={{ fontSize: '52px', fontWeight: 300, color: 'var(--border2)', marginBottom: '12px' }}>↑</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Заполните форму и нажмите «Рассчитать»</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media(max-width:1024px){
          div[style*="gridTemplateColumns: '1fr 380px'"]{grid-template-columns:1fr!important;}
          div[style*="position: sticky"]{position:relative!important;top:auto!important;}
        }
        @media(max-width:768px){
          .container{padding-left:20px!important;padding-right:20px!important;}
          div[style*="gridTemplateColumns: '1fr 1fr'"]{grid-template-columns:1fr!important;}
        }
      `}</style>
    </div>
  );
}
