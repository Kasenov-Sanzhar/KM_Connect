import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ErrorBoundary } from 'react-error-boundary';
import { models, getModelById, formatPrice } from '../data/models';
import { GLB } from '../configurator/constants';
import Configurator3DError from '../components/configurator/Configurator3DError';
import {
  trModelName,
  trColorName,
  trTrimName,
  trTrimWheels,
  trEngineName,
  trOptionName,
  trModelDrive,
} from '../utils/modelI18n';
import '../styles/configurator.css';

const ConfiguratorCanvas = lazy(() => import('../configurator/ConfiguratorCanvas'));

export default function ConfiguratorPage() {
  const { t, i18n } = useTranslation();
  const lang = (() => {
    const l = (i18n.language || 'ru').split('-')[0];
    if (l === 'en') return 'en';
    if (l === 'kz' || l === 'kk') return 'kz';
    return 'ru';
  })();

  const [params] = useSearchParams();
  const [modelId, setModelId] = useState(params.get('model') || 'adal');
  const [colorIdx, setColorIdx] = useState(0);
  const [engineIdx, setEngineIdx] = useState(0);
  const [trimIdx, setTrimIdx] = useState(0);
  const [opts, setOpts] = useState([]);
  const [tab, setTab] = useState('color');
  const [saved, setSaved] = useState(false);
  const [cameraPreset, setCameraPreset] = useState('front');
  const [finish, setFinish] = useState('metallic');

  const tabs = useMemo(
    () => [
      { id: 'color', label: t('configurator.tabs.color') },
      { id: 'trim', label: t('configurator.tabs.trim') },
      { id: 'engine', label: t('configurator.tabs.engine') },
      { id: 'options', label: t('configurator.tabs.options') },
    ],
    [t]
  );

  const views = useMemo(
    () => [
      { id: 'front', label: t('configurator.views.front') },
      { id: 'side', label: t('configurator.views.side') },
      { id: 'rear', label: t('configurator.views.rear') },
      { id: 'top', label: t('configurator.views.top') },
    ],
    [t]
  );

  const model = getModelById(modelId);

  useEffect(() => {
    setColorIdx(0);
    setEngineIdx(0);
    setTrimIdx(0);
    setOpts([]);
    setCameraPreset('front');
  }, [modelId]);

  const viewer = model?.viewer ?? {
    glbUrl: GLB.toyCar,
    fitHeight: 1.85,
    scale: 1,
    rotationY: 0,
    y: 0,
  };

  useEffect(() => {
    const url = viewer.glbUrl;
    if (!url) return;
    void import('@react-three/drei').then((drei) => {
      drei.useGLTF.preload(url);
    });
    // Preload следующей модели в фоне
    const currentIdx = models.findIndex((m) => m.id === modelId);
    const nextModel = models[(currentIdx + 1) % models.length];
    if (nextModel?.viewer?.glbUrl && nextModel.viewer.glbUrl !== url) {
      void import('@react-three/drei').then((drei) => {
        drei.useGLTF.preload(nextModel.viewer.glbUrl);
      });
    }
  }, [viewer.glbUrl, modelId]);

  if (!model) return null;

  const wheelTier = model.trims[trimIdx]?.wheelTier ?? 'base';

  const total =
    model.price +
    (model.trims[trimIdx]?.price || 0) +
    (model.engines[engineIdx]?.price || 0) +
    opts.reduce((s, id) => s + (model.options.find((o) => o.id === id)?.price || 0), 0);

  const toggleOpt = (id) => setOpts((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const handleSave = () => {
    const cfg = {
      model: model.id,
      modelName: trModelName(t, model),
      color: model.colors[colorIdx],
      engine: model.engines[engineIdx],
      trim: model.trims[trimIdx],
      options: opts.map((id) => model.options.find((o) => o.id === id)),
      totalPrice: total,
      savedAt: new Date().toISOString(),
    };
    const list = JSON.parse(localStorage.getItem('km_configs') || '[]');
    list.push(cfg);
    localStorage.setItem('km_configs', JSON.stringify(list));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const optionsTotal = opts.reduce((s, id) => s + (model.options.find((o) => o.id === id)?.price || 0), 0);
  const engineExtra = model.engines[engineIdx]?.price || 0;
  const trimExtra = model.trims[trimIdx]?.price || 0;
  const color = model.colors[colorIdx];

  const eng = model.engines[engineIdx];
  const trim = model.trims[trimIdx];

  return (
    <div className="configurator-root">
      <motion.div
        className="configurator-topbar"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div
              style={{                fontSize: '9px',
                fontWeight: 600,
                letterSpacing: '1.6px',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '3px',
              }}
            >
              {t('configurator.title')}
            </div>
            <h1 style={{ fontSize: '24px', fontWeight: 500, letterSpacing: '-0.02em' }}>
              {trModelName(t, model)} — {trim ? trTrimName(t, model, trim) : ''}
            </h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{                fontSize: '9px',
                fontWeight: 600,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '3px',
              }}
            >
              {t('configurator.total')}
            </div>
            <div style={{ fontSize: '28px', fontWeight: 500, color: 'var(--accent)' }}>
              {formatPrice(total, lang)}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="configurator-main">
        <motion.div
          className="configurator-viewport"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <div className="configurator-model-bar">
            {models.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModelId(m.id)}
                className={`configurator-model-chip ${modelId === m.id ? 'configurator-model-chip--active' : ''}`}
              >
                {trModelName(t, m)}
              </button>
            ))}
          </div>

          <div className="configurator-canvas-wrap">
            <ErrorBoundary FallbackComponent={Configurator3DError} resetKeys={[viewer.glbUrl]}>
              <Suspense fallback={<div className="configurator-canvas-fallback">{t('configurator.sceneLoading')}</div>}>
                <ConfiguratorCanvas
                  glbUrl={viewer.glbUrl}
                  colorHex={color.hex}
                  finish={finish}
                  viewer={viewer}
                  cameraPreset={cameraPreset}
                  wheelTier={wheelTier}
                />
              </Suspense>
            </ErrorBoundary>
          </div>

          <div className="configurator-view-controls" role="toolbar" aria-label={t('configurator.viewsAria')}>
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`configurator-view-btn ${cameraPreset === v.id ? 'configurator-view-btn--on' : ''}`}
                onClick={() => setCameraPreset(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="configurator-specs">
            {[
              [eng ? trEngineName(t, model, eng) : '—', t('configurator.specLabels.engine')],
              [eng?.acceleration ?? t(`modelsMeta.${model.id}.specs.acceleration`, { defaultValue: model.specs.acceleration }), t('configurator.specLabels.accel')],
              [trModelDrive(t, model), t('configurator.specLabels.drive')],
            ].map(([val, label]) => (
              <div key={String(label)}>
                <div
                  style={{                    fontSize: '8px',
                    fontWeight: 600,
                    letterSpacing: '1.2px',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: '2px',
                  }}
                >
                  {label}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text)' }}>{val}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.aside
          className="configurator-side"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="configurator-tabs">
            {tabs.map((tb) => (
              <button
                key={tb.id}
                type="button"
                className={`configurator-tab ${tab === tb.id ? 'configurator-tab--active' : ''}`}
                onClick={() => setTab(tb.id)}
              >
                {tb.label}
              </button>
            ))}
          </div>

          <div className="configurator-scroll">
            {tab === 'color' && (
              <>
                <div className="configurator-finish-row">
                  <button
                    type="button"
                    className={`configurator-finish-btn ${finish === 'metallic' ? 'configurator-finish-btn--on' : ''}`}
                    onClick={() => setFinish('metallic')}
                  >
                    {t('configurator.finish.metallic')}
                  </button>
                  <button
                    type="button"
                    className={`configurator-finish-btn ${finish === 'gloss' ? 'configurator-finish-btn--on' : ''}`}
                    onClick={() => setFinish('gloss')}
                  >
                    {t('configurator.finish.gloss')}
                  </button>
                  <button
                    type="button"
                    className={`configurator-finish-btn ${finish === 'matte' ? 'configurator-finish-btn--on' : ''}`}
                    onClick={() => setFinish('matte')}
                  >
                    {t('configurator.finish.matte')}
                  </button>
                  <button
                    type="button"
                    className={`configurator-finish-btn ${finish === 'satin' ? 'configurator-finish-btn--on' : ''}`}
                    onClick={() => setFinish('satin')}
                  >
                    {t('configurator.finish.satin')}
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {model.colors.map((c, i) => (
                    <motion.button
                      key={i}
                      type="button"
                      onClick={() => setColorIdx(i)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        border: '1px solid',
                        borderColor: colorIdx === i ? 'var(--accent)' : 'var(--border)',
                        background: colorIdx === i ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                        borderRadius: 'var(--r-sm)',
                        padding: '10px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'var(--t)',
                        textAlign: 'left',
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: c.hex,
                          flexShrink: 0,
                          boxShadow: '0 0 0 1px rgba(255,255,255,0.1)',
                        }}
                      />
                      <div>
                        <div style={{ fontSize: '12px', color: 'var(--text)' }}>{trColorName(t, model, i)}</div>
                        {colorIdx === i && (
                          <div style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '0.8px', color: 'var(--accent)' }}>
                            {t('configurator.selected')}
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </>
            )}

            {tab === 'trim' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {model.trims.map((trm, i) => (
                  <button
                    key={trm.id}
                    type="button"
                    onClick={() => setTrimIdx(i)}
                    style={{
                      border: '1px solid',
                      borderColor: trimIdx === i ? 'var(--accent)' : 'var(--border)',
                      background: trimIdx === i ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                      borderRadius: 'var(--r-sm)',
                      padding: '14px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      transition: 'var(--t)',
                    }}
                  >
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <div style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text)' }}>{trTrimName(t, model, trm)}</div>
                      {trm.wheelsLabel && (
                        <div
                          style={{                            fontSize: '9px',
                            color: 'var(--text-muted)',
                            marginTop: '8px',
                            letterSpacing: '0.06em',
                            lineHeight: 1.45,
                          }}
                        >
                          {t('configurator.wheelsPrefix')} {trTrimWheels(t, model, trm)}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                      {trm.price === 0 ? t('configurator.base') : `+${formatPrice(trm.price, lang)}`}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {tab === 'engine' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {model.engines.map((e, i) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setEngineIdx(i)}
                    style={{
                      border: '1px solid',
                      borderColor: engineIdx === i ? 'var(--accent)' : 'var(--border)',
                      background: engineIdx === i ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                      borderRadius: 'var(--r-sm)',
                      padding: '14px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'var(--t)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <div style={{ fontSize: '16px', fontWeight: 500 }}>{trEngineName(t, model, e)}</div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)' }}>
                        {e.price === 0 ? t('configurator.baseEngine') : `+${formatPrice(e.price, lang)}`}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--text-muted)' }}>
                      <span>{t('configurator.accelRow', { v: e.acceleration })}</span>
                      <span>{t('configurator.fuelRow', { v: e.fuel })}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {tab === 'options' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {model.options.map((o) => {
                  const on = opts.includes(o.id);
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => toggleOpt(o.id)}
                      style={{
                        border: '1px solid',
                        borderColor: on ? 'var(--accent)' : 'var(--border)',
                        background: on ? 'rgba(200,169,110,0.06)' : 'var(--surface2)',
                        borderRadius: 'var(--r-sm)',
                        padding: '12px 14px',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        transition: 'var(--t)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '3px',
                            flexShrink: 0,
                            background: on ? 'var(--accent)' : 'transparent',
                            border: '1px solid',
                            borderColor: on ? 'var(--accent)' : 'var(--border2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'var(--t)',
                          }}
                        >
                          {on && (
                            <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden>
                              <path d="M1 3.5L3.5 6L8 1" stroke="#0A0A0C" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          )}
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--text)' }}>{trOptionName(t, model, o)}</span>
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                        +{formatPrice(o.price, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div style={{ borderTop: '1px solid var(--border)', padding: '18px 20px', flexShrink: 0 }}>
            <div style={{ marginBottom: '14px' }}>
              {[
                [`${trModelName(t, model)} ${trim ? trTrimName(t, model, trim) : ''}`, model.price + trimExtra],
                engineExtra > 0 && [`+ ${trEngineName(t, model, model.engines[engineIdx])}`, engineExtra],
                optionsTotal > 0 && [`+ ${t('configurator.optionsCount', { count: opts.length })}`, optionsTotal],
              ]
                .filter(Boolean)
                .map(([l, v]) => (
                  <div
                    key={String(l)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '5px 0',
                      borderBottom: '1px solid var(--border)',
                      fontSize: '11px',
                    }}
                  >
                    <span style={{ color: 'var(--text-sec)' }}>{l}</span>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>{formatPrice(v, lang)}</span>
                  </div>
                ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px' }}>
                <span style={{ fontSize: '16px', fontWeight: 500 }}>{t('configurator.summary')}</span>
                <span style={{ fontSize: '22px', color: 'var(--accent)' }}>{formatPrice(total, lang)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                type="button"
                onClick={handleSave}
                className={saved ? 'btn-ghost' : 'btn-primary'}
                style={{ justifyContent: 'center', color: saved ? 'var(--success)' : undefined, borderColor: saved ? 'var(--success)' : undefined }}
              >
                {saved ? t('configurator.saved') : t('configurator.save')}
              </button>
              <Link to={`/booking?model=${model.id}&price=${total}`} className="btn-ghost" style={{ justifyContent: 'center' }}>
                {t('configurator.toBooking')}
              </Link>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
