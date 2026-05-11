import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import LanguageSwitcher from '../LanguageSwitcher';

const NAV_KEYS = [
  { key: 'nav.home',         href: '/' },
  { key: 'nav.models',       href: '/models' },
  { key: 'nav.configurator', href: '/configurator' },
  { key: 'nav.finance',      href: '/finance' },
  { key: 'nav.service',      href: '/service' },
  { key: 'nav.testDrive',    href: '/test-drive' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const navItems = useMemo(
    () => NAV_KEYS.map(({ key, href }) => ({ label: t(key), href })),
    [t]
  );
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const { user, signOut } = useAuth();
  const location  = useLocation();
  const navigate  = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const isActive = (href) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  // ── Базовый стиль навбара ─────────────────────────────────────
  // При прокрутке → полностью непрозрачный тёмный.
  // Наверху → полупрозрачная подложка, как у language switcher,
  //   чтобы текст читался поверх любого Hero-фото.
  const navBg = scrolled
    ? 'rgba(10,10,12,0.97)'
    : 'rgba(10,10,12,0.55)';

  const navBlur = scrolled ? 'blur(28px)' : 'blur(18px)';
  const navBorder = scrolled
    ? '1px solid rgba(200,169,110,0.12)'
    : '1px solid rgba(255,255,255,0.07)';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? '0 48px' : '0 48px',
        height: scrolled ? '62px' : '72px',
        background: navBg,
        borderBottom: navBorder,
        backdropFilter: navBlur,
        WebkitBackdropFilter: navBlur,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'height 0.3s ease, background 0.3s ease, backdrop-filter 0.3s ease',
      }}>

        {/* ── Logo ─────────────────────────────────────────────── */}
        <Link to="/" style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          textDecoration: 'none', flexShrink: 0,
        }}>
          <KMLogo />
          <div style={{
            fontSize: '17px',
            fontWeight: 400,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--text)',
          }}>
            KM <span style={{ color: 'var(--accent)' }}>Connect</span>
          </div>
        </Link>

        {/* ── Desktop nav ─────────────────────────────────────── */}
        <div className="nav-desktop" style={{
          display: 'flex', alignItems: 'center', gap: '32px',
        }}>
          {navItems.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link key={href} to={href} style={{
                fontSize: '13px',
                fontWeight: active ? 600 : 500,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                color: active ? 'var(--accent)' : 'var(--text)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                // Тонкая золотая линия под активным пунктом
                borderBottom: active ? '1px solid var(--accent)' : '1px solid transparent',
                paddingBottom: '2px',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--accent)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--text)'; }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* ── Right block ─────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
          <LanguageSwitcher />

          {user ? (
            <>
              <Link to="/account" style={{
                display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px', fontWeight: 600, color: 'var(--bg)',
                  flexShrink: 0,
                }}>
                  {(user.displayName || user.email)?.[0]?.toUpperCase()}
                </div>
                <span className="nav-desktop" style={{
                  fontSize: '13px', fontWeight: 500, color: 'var(--text)',
                }}>
                  {user.displayName?.split(' ')[0] || t('nav.account')}
                </span>
              </Link>

              <button
                onClick={() => { signOut(); navigate('/'); }}
                style={{
                  fontSize: '11px', fontWeight: 500, letterSpacing: '1px',
                  color: 'var(--text-muted)', textTransform: 'uppercase',
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s ease', padding: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--error)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                {t('nav.signOut')}
              </button>
            </>
          ) : (
            <Link to="/auth" style={{
              fontSize: '12px', fontWeight: 600, letterSpacing: '1.2px',
              textTransform: 'uppercase', color: 'var(--text)',
              textDecoration: 'none', padding: '8px 18px',
              border: '1px solid rgba(237,234,228,0.3)',
              borderRadius: 'var(--r-sm)',
              background: 'rgba(237,234,228,0.06)',
              backdropFilter: 'blur(8px)',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.color = 'var(--accent)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(237,234,228,0.3)';
              e.currentTarget.style.color = 'var(--text)';
            }}
            >
              {t('nav.signIn')}
            </Link>
          )}

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="nav-burger"
            style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '4px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: 22, height: 1.5,
                background: 'var(--text)',
                borderRadius: '1px',
                transition: '0.25s ease',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(4.5px, 4.5px)'
                    : i === 2 ? 'rotate(-45deg) translate(4.5px, -4.5px)'
                    : 'scaleX(0)'
                  : 'none',
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay ───────────────────────────────────── */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 99,
          background: 'rgba(10,10,12,0.98)',
          backdropFilter: 'blur(24px)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: '28px', animation: 'fadeIn 0.2s ease',
        }}>
          {navItems.map(({ label, href }) => (
            <Link key={href} to={href} style={{
              fontSize: '32px', fontWeight: 300,
              color: isActive(href) ? 'var(--accent)' : 'var(--text)',
              letterSpacing: '0.05em', textDecoration: 'none',
              transition: 'color 0.2s',
            }}>
              {label}
            </Link>
          ))}
          <div style={{ width: '40px', height: '1px', background: 'var(--border)', margin: '8px 0' }} />
          <LanguageSwitcher />
          {!user ? (
            <Link to="/auth" style={{
              fontSize: '12px', letterSpacing: '1.8px',
              color: 'var(--accent)', textTransform: 'uppercase',
              textDecoration: 'none',
            }}>
              {t('nav.mobileAuth')}
            </Link>
          ) : (
            <Link to="/account" style={{
              fontSize: '12px', letterSpacing: '1.8px',
              color: 'var(--accent)', textTransform: 'uppercase',
              textDecoration: 'none',
            }}>
              {t('nav.mobileAccount')}
            </Link>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-burger  { display: flex !important; }
          nav { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>
    </>
  );
}

function KMLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" stroke="#C8A96E" strokeWidth="0.8" fill="none" />
      <path d="M9 9L9 27M9 18L17 9M9 18L17 27" stroke="#C8A96E" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <path d="M20 9L27 9L27 16L20 16L20 9Z M20 20L27 20L27 27L20 27Z" stroke="#C8A96E" strokeWidth="1.4" fill="none"/>
    </svg>
  );
}
