import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { models } from '../../data/models';
import { trModelName } from '../../utils/modelI18n';

const SOCIAL_KEYS = ['instagram', 'telegram', 'youtube'];

export default function Footer() {
  const { t } = useTranslation();

  const serviceLinks = [
    [t('footerLinks.configurator'), '/configurator'],
    [t('footerLinks.financeCalc'), '/finance'],
    [t('footerLinks.testDrive'), '/test-drive'],
    [t('footerLinks.booking'), '/booking'],
    [t('footerLinks.service'), '/service'],
    [t('footerLinks.account'), '/account'],
  ];

  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>

          {/* Brand */}
          <div>
            <div style={{ fontSize: '20px', fontWeight: 400, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
              KM <span style={{ color: 'var(--accent)' }}>Connect</span>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '1.8', maxWidth: '280px', marginBottom: '24px' }}>
              {t('footer.brand')}
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {SOCIAL_KEYS.map((key) => (
                <a
                  key={key}
                  href="#"
                  style={{ fontSize: '10px', fontWeight: 500,
                    letterSpacing: '0.8px', textTransform: 'uppercase',
                    color: 'var(--text-muted)', textDecoration: 'none', transition: 'var(--t)',
                  }}
                  onMouseEnter={(e) => { e.target.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.target.style.color = 'var(--text-muted)'; }}
                >
                  {t(`social.${key}`)}
                </a>
              ))}
            </div>
          </div>

          {/* Models */}
          <FooterCol title={t('footer.models')}>
            {models.map((m) => (
              <Link
                key={m.id}
                to={`/models/${m.id}`}
                style={{
                  display: 'block', fontSize: '13px', color: 'var(--text-sec)',
                  marginBottom: '10px', textDecoration: 'none', transition: 'var(--t)',
                }}
                onMouseEnter={(e) => { e.target.style.color = 'var(--text)'; }}
                onMouseLeave={(e) => { e.target.style.color = 'var(--text-sec)'; }}
              >
                {trModelName(t, m)}
              </Link>
            ))}
          </FooterCol>

          {/* Services */}
          <FooterCol title={t('footer.services')}>
            {serviceLinks.map(([label, href]) => (
              <Link
                key={href}
                to={href}
                style={{
                  display: 'block', fontSize: '13px', color: 'var(--text-sec)',
                  marginBottom: '10px', textDecoration: 'none', transition: 'var(--t)',
                }}
                onMouseEnter={(e) => { e.target.style.color = 'var(--text)'; }}
                onMouseLeave={(e) => { e.target.style.color = 'var(--text-sec)'; }}
              >
                {label}
              </Link>
            ))}
          </FooterCol>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>
              {t('footer.contacts')}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-sec)', lineHeight: '2' }}>
              <div>{t('footer.city')}</div>
              <div>{t('footer.street')}</div>
              <div style={{ marginTop: '12px' }}>
                <a href="tel:+77000000000" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '18px' }}>
                  +7 700 000 00 00
                </a>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                connect@kassenov.kz
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid var(--border)', paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
            {t('footer.copyright')}
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a
              href="#"
              style={{ fontSize: '11px', color: 'var(--text-muted)',
                textDecoration: 'none', transition: 'var(--t)',
              }}
              onMouseEnter={(e) => { e.target.style.color = 'var(--text-sec)'; }}
              onMouseLeave={(e) => { e.target.style.color = 'var(--text-muted)'; }}
            >
              {t('footer.privacy')}
            </a>
            <a
              href="#"
              style={{ fontSize: '11px', color: 'var(--text-muted)',
                textDecoration: 'none', transition: 'var(--t)',
              }}
              onMouseEnter={(e) => { e.target.style.color = 'var(--text-sec)'; }}
              onMouseLeave={(e) => { e.target.style.color = 'var(--text-muted)'; }}
            >
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          footer .container > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>
        {title}
      </div>
      {children}
    </div>
  );
}
