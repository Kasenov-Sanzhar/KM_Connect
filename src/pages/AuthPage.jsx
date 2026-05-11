import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage() {
  const { t } = useTranslation();
  const [mode, setMode] = useState('login');
  const { signIn, signUp, checkVin } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 480px',
      background: 'var(--bg)',
    }}>
      {/* Left — Visual */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '60px',
        backgroundImage: 'url(/images/models/jaqin.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(10,10,12,0.9) 0%, rgba(10,10,12,0.5) 100%)',
        }} />
        <div style={{ position: 'relative' }}>
          <div style={{ marginBottom: '48px' }}>
            <Link to="/" style={{
              fontSize: '22px', fontWeight: 400,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--text)', textDecoration: 'none',
            }}>
              KM <span style={{ color: 'var(--accent)' }}>Connect</span>
            </Link>
          </div>

          <div style={{ fontSize: '48px', fontWeight: 300, lineHeight: 1.1, marginBottom: '16px' }}>
            KM Jaqin<br />
            <em style={{ color: 'var(--accent)' }}>2025</em>
          </div>
          <p style={{ color: 'var(--text-sec)', fontSize: '15px', lineHeight: '1.7', maxWidth: '400px' }}>
            {t('authPage.ecosystemNote')}
          </p>

          <div style={{ display: 'flex', gap: '40px', marginTop: '40px' }}>
            {[
              [t('home.spec7y'), t('authPage.statWarranty')],
              ['150 000',        t('authPage.statKm')],
              ['2024',           t('authPage.statYear')],
            ].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: '28px', fontWeight: 300, color: 'var(--accent)' }}>{n}</div>
                <div style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '2px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Form */}
      <div style={{
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '60px 48px',
        background: 'var(--surface)',
        borderLeft: '1px solid var(--border)',
        overflowY: 'auto',
      }}>
        {/* Tabs */}
        <div style={{ display: 'flex', marginBottom: '40px', borderBottom: '1px solid var(--border)' }}>
          {['login', 'register'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1, padding: '14px 0',
                fontSize: '11px', fontWeight: 600, letterSpacing: '1.4px', textTransform: 'uppercase',
                background: 'none', border: 'none',
                borderBottom: '2px solid',
                borderBottomColor: mode === m ? 'var(--accent)' : 'transparent',
                color: mode === m ? 'var(--accent)' : 'var(--text-muted)',
                cursor: 'pointer', transition: 'var(--t)',
              }}
            >
              {m === 'login' ? t('authPage.tabLogin') : t('authPage.tabRegister')}
            </button>
          ))}
        </div>

        {mode === 'login' ? (
          <LoginForm onSuccess={() => navigate('/account')} signIn={signIn} />
        ) : (
          <RegisterForm onSuccess={() => navigate('/account')} signUp={signUp} checkVin={checkVin} />
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="gridTemplateColumns: '1fr 480px'"] { grid-template-columns: 1fr !important; }
          div[style*="backgroundImage"] { display: none !important; }
          div[style*="borderLeft: '1px solid var(--border)'"] { padding: 40px 24px !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Login Form ──────────────────────────────────────
function LoginForm({ onSuccess, signIn }) {
  // КРИТИЧНО: useTranslation обязателен — t() вызывается в этом компоненте
  const { t } = useTranslation();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signIn(email, password);
      onSuccess();
    } catch (err) {
      setError(getErrorMessage(err.code, t));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <div style={{ fontSize: '32px', fontWeight: 300, marginBottom: '8px' }}>
          {t('authPage.welcome')}
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-sec)' }}>
          {t('authPage.welcomeSub')}
        </div>
      </div>

      {error && (
        <div className="toast-error" style={{ padding: '12px 14px', borderRadius: 'var(--r-sm)', fontSize: '13px' }}>
          {error}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldEmail')}</label>
        <input
          type="email" value={email}
          onChange={e => setEmail(e.target.value)}
          className="form-input"
          placeholder="your@email.com"
          required autoComplete="email"
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldPassword')}</label>
        <input
          type="password" value={password}
          onChange={e => setPassword(e.target.value)}
          className="form-input"
          placeholder="••••••••"
          required autoComplete="current-password"
        />
      </div>

      <button
        type="submit" className="btn-primary btn-lg"
        disabled={loading}
        style={{ marginTop: '8px', opacity: loading ? 0.7 : 1 }}
      >
        {loading ? t('authPage.btnLoading') : t('authPage.btnLogin')}
      </button>

      <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
        {t('authPage.noAccount')}
      </div>
    </form>
  );
}

// ─── Register Form ──────────────────────────────────
function RegisterForm({ onSuccess, signUp, checkVin }) {
  // КРИТИЧНО: useTranslation обязателен — t() вызывается в этом компоненте
  const { t } = useTranslation();
  const [email,            setEmail]            = useState('');
  const [vin,              setVin]              = useState('');
  const [vinStatus,        setVinStatus]        = useState(null);
  const [name,             setName]             = useState('');
  const [password,         setPassword]         = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [loading,          setLoading]          = useState(false);
  const [error,            setError]            = useState('');

  const handleVinInput = async (value) => {
    setVin(value.toUpperCase());
    setVinStatus(null);
    if (value.length === 13) {
      setVinStatus('checking');
      const result = await checkVin(value.toUpperCase());
      setVinStatus(result);
    }
  };

  const calcPasswordStrength = (val) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    setPasswordStrength(score);
    setPassword(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signUp(email, password, name, vin);
      onSuccess();
    } catch (err) {
      setError(err.message || getErrorMessage(err.code, t));
    } finally {
      setLoading(false);
    }
  };

  const strengthColors = ['var(--error)', 'var(--error)', 'var(--warning)', 'var(--warning)', 'var(--success)'];
  const strengthLabels = ['', t('authPage.strengthWeak'), t('authPage.strengthWeak'), t('authPage.strengthMed'), t('authPage.strengthStrong')];

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <div style={{ fontSize: '32px', fontWeight: 300, marginBottom: '8px' }}>
          {t('authPage.createId')}
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-sec)' }}>
          {t('authPage.createIdSub')}
        </div>
      </div>

      {error && (
        <div className="toast-error" style={{ padding: '12px 14px', borderRadius: 'var(--r-sm)', fontSize: '13px' }}>
          {error}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldEmail')}</label>
        <input
          type="email" value={email}
          onChange={e => setEmail(e.target.value)}
          className="form-input"
          placeholder="your@email.com"
          required autoComplete="email"
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldVin')}</label>
        <input
          type="text" value={vin}
          onChange={e => handleVinInput(e.target.value)}
          className="form-input"
          placeholder="KMJQ20260000X"
          maxLength={13} required
          style={{ fontFamily: 'monospace', letterSpacing: '0.12em' }}
        />
        {vinStatus === 'checking' && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
            {t('authPage.vinChecking')}
          </div>
        )}
        {vinStatus && vinStatus !== 'checking' && (
          <div style={{
            marginTop: '8px', padding: '10px 12px',
            borderRadius: 'var(--r-sm)', fontSize: '12px',
            ...(vinStatus.valid
              ? { background: 'rgba(90,170,118,0.10)', border: '1px solid rgba(90,170,118,0.25)', color: 'var(--success)' }
              : { background: 'rgba(212,90,90,0.10)',  border: '1px solid rgba(212,90,90,0.25)',  color: 'var(--error)' }
            ),
          }}>
            {vinStatus.valid ? (
              <>
                {t('authPage.vinFound')} <strong>{vinStatus.car?.model} {vinStatus.car?.year}</strong>
                {vinStatus.car?.color && ` — ${vinStatus.car.color}`}
              </>
            ) : (
              `${t('authPage.vinError')} ${vinStatus.message}`
            )}
          </div>
        )}
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
          {t('authPage.vinHint')}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldName')}</label>
        <input
          type="text" value={name}
          onChange={e => setName(e.target.value)}
          className="form-input"
          placeholder={t('authPage.placeholder')}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('authPage.fieldPassword')}</label>
        <input
          type="password" value={password}
          onChange={e => calcPasswordStrength(e.target.value)}
          className="form-input"
          placeholder={t('authPage.minPassword')}
          required minLength={8}
          autoComplete="new-password"
        />
        {password && (
          <div style={{ marginTop: '8px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  flex: 1, height: '3px', borderRadius: '2px',
                  background: i <= passwordStrength ? strengthColors[passwordStrength] : 'var(--surface3)',
                  transition: 'background 0.2s',
                }} />
              ))}
            </div>
            {passwordStrength > 0 && (
              <div style={{ fontSize: '11px', color: strengthColors[passwordStrength] }}>
                {strengthLabels[passwordStrength]}
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="submit" className="btn-primary btn-lg"
        disabled={loading || (vinStatus && !vinStatus.valid)}
        style={{ marginTop: '8px', opacity: (loading || (vinStatus && !vinStatus.valid)) ? 0.7 : 1 }}
      >
        {loading ? t('authPage.btnRegLoading') : t('authPage.btnRegister')}
      </button>

      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.6' }}>
        {t('authPage.terms')}
      </div>
    </form>
  );
}

// ─── Error helper ────────────────────────────────────
function getErrorMessage(code, t) {
  if (typeof t !== 'function') {
    const fallback = {
      'auth/invalid-email':        'Invalid email',
      'auth/user-not-found':       'User not found',
      'auth/wrong-password':       'Wrong password',
      'auth/email-already-in-use': 'Email already in use',
      'auth/weak-password':        'Password too weak',
      'auth/too-many-requests':    'Too many attempts',
      'auth/network-request-failed': 'Network error',
      'auth/invalid-credential':   'Invalid credentials',
    };
    return fallback[code] || code;
  }
  const messages = {
    'auth/invalid-email':          t('authPage.errInvalidEmail'),
    'auth/user-not-found':         t('authPage.errUserNotFound'),
    'auth/wrong-password':         t('authPage.errWrongPassword'),
    'auth/email-already-in-use':   t('authPage.errEmailInUse'),
    'auth/weak-password':          t('authPage.errWeakPassword'),
    'auth/too-many-requests':      t('authPage.errTooMany'),
    'auth/network-request-failed': t('authPage.errNetwork'),
    'auth/invalid-credential':     t('authPage.errBadCred'),
  };
  return messages[code] || t('authPage.errDefault', { defaultValue: code });
}
