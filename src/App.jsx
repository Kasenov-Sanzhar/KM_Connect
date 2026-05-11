import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useTranslation } from 'react-i18next';
import { AuthProvider } from './hooks/useAuth';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ModelsPage from './pages/ModelsPage';
import ModelDetailPage from './pages/ModelDetailPage';
import FinancePage from './pages/FinancePage';
import BookingPage from './pages/BookingPage';
import TestDrivePage from './pages/TestDrivePage';
import ServicePage from './pages/ServicePage';
import AccountPage from './pages/AccountPage';
import AuthPage from './pages/AuthPage';
import ConfiguratorPage from './pages/ConfiguratorPage';
import './styles/global.css';

// ── Global Error Fallback ────────────────────────────────────────
function GlobalErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', color: 'var(--text)', padding: '40px 24px', textAlign: 'center',
    }}>
      <div style={{
        width: '56px', height: '56px', borderRadius: '50%',
        border: '1px solid var(--error)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--error)', fontSize: '20px', marginBottom: '24px',
      }}>!</div>
      <h2 style={{ fontSize: '28px', fontWeight: 300, marginBottom: '12px' }}>
        Что-то пошло не так
      </h2>
      <p style={{ fontSize: '13px', color: 'var(--text-sec)', marginBottom: '24px', maxWidth: '420px', lineHeight: '1.7' }}>
        Произошла непредвиденная ошибка. Попробуйте обновить страницу.
      </p>
      {import.meta.env.DEV && error?.message && (
        <pre style={{
          fontSize: '11px', color: 'var(--error)', background: 'var(--surface2)',
          padding: '12px 16px', borderRadius: 'var(--r-sm)',
          maxWidth: '600px', overflowX: 'auto', marginBottom: '24px',
          textAlign: 'left', whiteSpace: 'pre-wrap', wordBreak: 'break-all',
        }}>
          {error.message}
        </pre>
      )}
      <button
        className="btn-primary"
        onClick={resetErrorBoundary}
      >
        Обновить страницу
      </button>
    </div>
  );
}

// ── Page loading fallback ────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{
      minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ fontSize: '11px', fontWeight: 600,
        letterSpacing: '1.8px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        Loading…
      </div>
    </div>
  );
}

// ── Layout ───────────────────────────────────────────────────────
function Layout() {
  const location = useLocation();
  const noLayout = ['/auth'].includes(location.pathname);

  if (noLayout) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"             element={<HomePage />} />
            <Route path="/models"       element={<ModelsPage />} />
            <Route path="/models/:id"   element={<ModelDetailPage />} />
            <Route path="/configurator" element={<ConfiguratorPage />} />
            <Route path="/finance"      element={<FinancePage />} />
            <Route path="/booking"      element={<BookingPage />} />
            <Route path="/test-drive"   element={<TestDrivePage />} />
            <Route path="/service"      element={<ServicePage />} />
            <Route path="/account"      element={<AccountPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

// ── Root ─────────────────────────────────────────────────────────
export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={GlobalErrorFallback}
      onReset={() => window.location.reload()}
    >
      <BrowserRouter>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
