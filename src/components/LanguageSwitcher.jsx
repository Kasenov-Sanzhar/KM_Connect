import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'kz', label: 'KZ' },
  { code: 'en', label: 'EN' },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const cur = (() => {
    const l = (i18n.language || 'ru').split('-')[0];
    if (l === 'en') return 'en';
    if (l === 'kz' || l === 'kk') return 'kz';
    return 'ru';
  })();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 8px',
        borderRadius: 'var(--r-sm)',
        border: '1px solid rgba(200,169,110,0.20)',
        background: 'rgba(10,10,12,0.55)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
      role="group"
      aria-label={t('lang.switch')}
    >
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => void i18n.changeLanguage(code)}
          style={{            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.10em',
            padding: '5px 9px',
            borderRadius: 'var(--r-xs)',
            border: 'none',
            cursor: 'pointer',
            background: cur === code ? 'var(--accent)' : 'transparent',
            color: cur === code ? 'var(--bg)' : 'var(--text-muted)',
            transition: 'var(--t)',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
