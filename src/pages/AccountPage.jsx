import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { formatPrice } from '../data/models';

// ── Mock data (статичная, не требует t()) ──────────────────────
const MOCK_ORDERS = [
  { id: 'KM-BK-482910', type: 'booking',  model: 'KM S5',    status: 'active',    date: '12.04.2024', amount: 24_900_000 },
  { id: 'KM-SV-291044', type: 'service',  model: 'KM Jaqin', status: 'completed', date: '02.03.2024', amount: 45_000    },
];
const MOCK_TD = [
  { id: 'KM-TD-881200', model: 'KM Jaqin', dealer: 'KM Центр — Розыбакиева', date: '20.04.2024', time: '11:00', status: 'upcoming' },
];

export default function AccountPage() {
  const { t } = useTranslation();
  const { user, userData, vehicleData, signOut } = useAuth();
  const [tab, setTab] = useState('overview');
  const savedConfigs = JSON.parse(localStorage.getItem('km_configs') || '[]');

  if (!user) return <Navigate to="/auth" replace />;

  // ── Данные зависящие от t() — внутри компонента ─────────────
  const STATUS = {
    active:    { label: t('accountPage.statusActive'),   color: 'var(--accent)' },
    completed: { label: t('accountPage.statusDone'),     color: 'var(--success)' },
    cancelled: { label: t('accountPage.statusCancel'),   color: 'var(--error)' },
    upcoming:  { label: t('accountPage.statusUpcoming'), color: 'var(--accent)' },
  };

  const TABS = [
    { id: 'overview',   label: t('accountPage.tabOverview')   },
    { id: 'vehicle',    label: t('accountPage.tabVehicle')    },
    { id: 'orders',     label: t('accountPage.tabOrders')     },
    { id: 'testdrives', label: t('accountPage.tabTestDrives') },
    { id: 'configs',    label: t('accountPage.tabConfigs')    },
    { id: 'settings',  label: t('accountPage.tabSettings')   },
  ];

  const QUICK_ACTIONS = [
    ['/configurator', t('accountPage.qaConfigurator'), t('accountPage.qaConfigDesc')],
    ['/test-drive',   t('accountPage.qaTestDrive'),    t('accountPage.qaTestDesc')],
    ['/service',      t('accountPage.qaService'),      t('accountPage.qaServiceDesc')],
    ['/finance',      t('accountPage.qaFinance'),      t('accountPage.qaFinanceDesc')],
    ['/booking',      t('accountPage.qaBooking'),      t('accountPage.qaBookDesc')],
    ['/models',       t('accountPage.qaCatalog'),      t('accountPage.qaCatalogDesc')],
  ];

  const displayName = user.displayName || userData?.name || user.email;
  const kmId = userData?.vin ? `KM-${userData.vin}` : `KM-${user.uid.slice(0,8).toUpperCase()}`;

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh' }}>
      {/* Profile header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '44px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>
          <div style={{
            width: '68px', height: '68px', borderRadius: '50%',
            background: 'var(--accent)', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 400, color: 'var(--bg)',
          }}>
            {displayName?.[0]?.toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '30px', fontWeight: 300, marginBottom: '4px' }}>
              {displayName}
            </h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>{user.email}</div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.5px' }}>KM ID: {kmId}</div>
            </div>
          </div>
          {vehicleData && (
            <div className="badge badge-gold" style={{ fontSize: '10px', padding: '5px 14px' }}>
              {vehicleData.model} {vehicleData.year}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: 'rgba(10,10,12,0.96)', backdropFilter: 'blur(24px)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="container" style={{ display: 'flex', overflowX: 'auto' }}>
          {TABS.map(tb => (
            <button key={tb.id} onClick={() => setTab(tb.id)} style={{
              padding: '15px 20px', whiteSpace: 'nowrap', fontSize: '10px', fontWeight: 600,
              letterSpacing: '1.2px', textTransform: 'uppercase',
              background: 'none', border: 'none',
              borderBottom: '2px solid', borderBottomColor: tab === tb.id ? 'var(--accent)' : 'transparent',
              color: tab === tb.id ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer', transition: 'var(--t)',
            }}>{tb.label}</button>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: '44px 48px 80px' }}>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--border)', marginBottom: '44px' }}>
              {[
                [MOCK_ORDERS.filter(o => o.status === 'active').length.toString(), t('accountPage.statActive')],
                [MOCK_TD.length.toString(),         t('accountPage.statTestDrives')],
                [savedConfigs.length.toString(),    t('accountPage.statConfigs')],
                [vehicleData ? vehicleData.healthScore + '%' : '—', t('accountPage.statHealth')],
              ].map(([n, l]) => (
                <div key={l} style={{ background: 'var(--surface2)', padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontSize: '38px', fontWeight: 300, color: 'var(--accent)', lineHeight: 1, marginBottom: '5px' }}>{n}</div>
                  <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{l}</div>
                </div>
              ))}
            </div>

            <div className="section-label" style={{ marginBottom: '20px' }}>{t('accountPage.quickActions')}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '44px' }}>
              {QUICK_ACTIONS.map(([href, title, desc]) => (
                <Link key={href} to={href} style={{
                  background: 'var(--surface2)', border: '1px solid var(--border)',
                  borderRadius: 'var(--r-md)', padding: '18px', textDecoration: 'none', transition: 'var(--t)',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div style={{ fontSize: '18px', marginBottom: '3px' }}>{title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{desc}</div>
                </Link>
              ))}
            </div>

            <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '24px' }}>
              <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '12px' }}>
                {t('accountPage.kmIdNote')}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', maxWidth: '540px' }}>
                {t('accountPage.kmIdDesc')}
              </p>
            </div>
          </div>
        )}

        {/* VEHICLE */}
        {tab === 'vehicle' && (
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 300, marginBottom: '28px' }}>
              {t('accountPage.myVehicle')}
            </h2>
            {vehicleData ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '24px', gridColumn: '1/-1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ fontSize: '28px', fontWeight: 300, marginBottom: '4px' }}>
                        {vehicleData.model} {vehicleData.year}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        VIN: {vehicleData.vin || userData?.vin} · {vehicleData.color}
                      </div>
                    </div>
                    <div className="badge badge-ok">{t('accountPage.statusActive')}</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--border)' }}>
                    {[
                      [vehicleData.healthScore + '%', t('accountPage.health')],
                      [(vehicleData.mileageKm || 0).toLocaleString('ru') + ' км', t('accountPage.mileage')],
                      [vehicleData.fuelPercent + '%', t('accountPage.fuel')],
                      [vehicleData.batteryVolts + ' В', t('accountPage.battery')],
                    ].map(([v, l]) => (
                      <div key={l} style={{ background: 'var(--surface3)', padding: '16px', textAlign: 'center' }}>
                        <div style={{ fontSize: '24px', fontWeight: 300, color: 'var(--accent)', marginBottom: '3px' }}>{v}</div>
                        <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {[
                  [t('accountPage.engine'), vehicleData.engineTempC + ' °C',      vehicleData.engineTempC >= 85 && vehicleData.engineTempC <= 105 ? 'ok' : 'warn'],
                  [t('accountPage.oil'),    vehicleData.oilLevelPercent + '%',     vehicleData.oilLevelPercent > 25 ? 'ok' : 'err'],
                  [t('accountPage.fuel'),   vehicleData.fuelPercent + '%',         vehicleData.fuelPercent > 20 ? 'ok' : 'warn'],
                  [t('accountPage.battery'),vehicleData.batteryVolts + ' В',       vehicleData.batteryVolts >= 12.4 ? 'ok' : 'err'],
                ].map(([l, v, st]) => (
                  <div key={l} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '20px' }}>
                    <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>{l}</div>
                    <div style={{ fontSize: '26px', fontWeight: 300, marginBottom: '8px' }}>{v}</div>
                    <div style={{ height: '3px', background: 'var(--surface3)', borderRadius: '2px' }}>
                      <div style={{
                        height: '100%', borderRadius: '2px',
                        width: l === t('accountPage.battery') ? `${Math.min(100,((vehicleData.batteryVolts - 11) / 4) * 100)}%` : `${parseFloat(v)}%`,
                        background: st === 'ok' ? 'var(--success)' : st === 'warn' ? 'var(--warning)' : 'var(--error)',
                        transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)', maxWidth: '100%',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '56px', textAlign: 'center' }}>
                <div style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  {t('accountPage.noVehicle')}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>{t('accountPage.noVehicleDesc')}</p>
                <Link to="/auth" className="btn-outline">{t('accountPage.regVin')}</Link>
              </div>
            )}
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 300, marginBottom: '28px' }}>{t('accountPage.myOrders')}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--border)' }}>
              {MOCK_ORDERS.map(o => {
                const st = STATUS[o.status] || STATUS.active;
                return (
                  <div key={o.id} style={{ background: 'var(--surface2)', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '5px' }}>
                        <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{o.id}</div>
                        <div className="badge" style={{ background: 'transparent', border: `1px solid ${st.color}`, color: st.color, padding: '2px 8px' }}>{st.label}</div>
                      </div>
                      <div style={{ fontSize: '20px', marginBottom: '2px' }}>{o.model}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t(`accountPage.type${o.type.charAt(0).toUpperCase() + o.type.slice(1)}`, { defaultValue: o.type })} · {o.date}</div>
                    </div>
                    <div style={{ fontSize: '22px', color: 'var(--accent)' }}>{formatPrice(o.amount)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TEST DRIVES */}
        {tab === 'testdrives' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: 300 }}>{t('accountPage.myTestDrives')}</h2>
              <Link to="/test-drive" className="btn-outline">{t('accountPage.bookNew')}</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--border)' }}>
              {MOCK_TD.map(td => {
                const st = STATUS[td.status] || STATUS.upcoming;
                return (
                  <div key={td.id} style={{ background: 'var(--surface2)', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '5px' }}>
                        <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{td.id}</div>
                        <div className="badge" style={{ background: 'transparent', border: `1px solid ${st.color}`, color: st.color, padding: '2px 8px' }}>{st.label}</div>
                      </div>
                      <div style={{ fontSize: '20px', marginBottom: '2px' }}>{td.model}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{td.dealer}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '20px', color: 'var(--accent)' }}>{td.date}</div>
                      <div style={{ fontSize: '16px', color: 'var(--text-sec)' }}>{td.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CONFIGS */}
        {tab === 'configs' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: 300 }}>{t('accountPage.myConfigs')}</h2>
              <Link to="/configurator" className="btn-outline">{t('accountPage.newConfig')}</Link>
            </div>
            {savedConfigs.length === 0 ? (
              <EmptyState text={t('accountPage.emptyConfigs')} cta={t('accountPage.openConfigurator')} href="/configurator" />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {savedConfigs.map((c, i) => (
                  <div key={i} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ fontSize: '20px', marginBottom: '3px' }}>{c.modelName} — {c.trim?.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{c.engine?.name} · {c.color?.name} · {c.options?.length} {t('accountPage.options')}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{new Date(c.savedAt).toLocaleDateString('ru-KZ')}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <div style={{ fontSize: '20px', color: 'var(--accent)' }}>{formatPrice(c.totalPrice)}</div>
                      <Link to={`/configurator?model=${c.model}`} className="btn-ghost btn-sm">{t('accountPage.openConfig')}</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && (
          <div style={{ maxWidth: '520px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 300, marginBottom: '28px' }}>{t('accountPage.settings')}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--border)', marginBottom: '36px', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
              {[
                [t('accountPage.settingName'),  user.displayName || '—'],
                [t('accountPage.settingEmail'), user.email],
                [t('accountPage.settingVin'),   userData?.vin || t('accountPage.notLinked')],
                [t('accountPage.settingKmId'),  kmId],
              ].map(([l, v]) => (
                <div key={l} style={{ background: 'var(--surface2)', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{l}</div>
                  <div style={{ fontSize: '14px' }}>{v}</div>
                </div>
              ))}
            </div>
            <button onClick={signOut} style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase',
              color: 'var(--error)', background: 'transparent',
              border: '1px solid rgba(212,90,90,0.35)', borderRadius: 'var(--r-sm)',
              padding: '10px 24px', cursor: 'pointer', transition: 'var(--t)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,90,90,0.10)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >{t('accountPage.signOut')}</button>
          </div>
        )}
      </div>

      <style>{`
        @media(max-width:1024px){
          div[style*="repeat(4, 1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
          div[style*="repeat(3, 1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
        }
        @media(max-width:640px){
          div[style*="repeat(4, 1fr)"],
          div[style*="repeat(3, 1fr)"],
          div[style*="1fr 1fr"]{grid-template-columns:1fr!important;}
          .container{padding-left:20px!important;padding-right:20px!important;}
        }
      `}</style>
    </div>
  );
}

function EmptyState({ text, cta, href }) {
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '56px', textAlign: 'center' }}>
      <div style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '16px' }}>{text}</div>
      <Link to={href} className="btn-outline">{cta}</Link>
    </div>
  );
}
