import { useTranslation } from 'react-i18next';

export default function Configurator3DError({ error, resetErrorBoundary }) {
  const { t } = useTranslation();
  return (
    <div
      className="configurator-canvas-fallback"
      style={{
        flexDirection: 'column',
        gap: '16px',
        padding: '24px',
        textAlign: 'center',
        maxWidth: '360px',
        margin: '0 auto',
        lineHeight: 1.5,
      }}
    >
      <div style={{ color: 'var(--text-sec)', fontSize: '13px' }}>{t('configurator.modelLoadError')}</div>
      {import.meta.env.DEV && error?.message && (
        <pre style={{ fontSize: '10px', color: 'var(--text-muted)', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
          {error.message}
        </pre>
      )}
      <button type="button" className="btn-primary btn-sm" onClick={resetErrorBoundary}>
        {t('common.retry')}
      </button>
    </div>
  );
}
