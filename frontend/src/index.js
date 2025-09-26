import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

// إنشاء سمة مخصصة
const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#7B68EE',
    },
    secondary: {
      main: '#6c5ce7',
    },
    background: {
      default: '#F5F7FA',
    },
  },
  typography: {
    fontFamily: '"Tajawal", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// عنصر التحميل
const LoadingSpinner = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#fff'
  }}>
    <div style={{
      textAlign: 'center',
      padding: '20px',
      borderRadius: '8px'
    }}>
      <div style={{ marginBottom: '20px' }}>جاري تحميل التطبيق...</div>
      <div style={{
        display: 'inline-block',
        width: '40px',
        height: '40px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #7B68EE',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
    </div>
  </div>
);

// مكون الخطأ الافتراضي
const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div style={{
    padding: '20px',
    textAlign: 'center',
    backgroundColor: '#fff5f5',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  }}>
    <h2 style={{ color: '#d32f2f' }}>حدث خطأ في التطبيق</h2>
    <p style={{ margin: '20px 0' }}>عذراً، حدث خطأ غير متوقع. يرجى تحديث الصفحة.</p>
    <button
      onClick={resetErrorBoundary}
      style={{
        backgroundColor: '#7B68EE',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        margin: '10px'
      }}
    >
      إعادة المحاولة
    </button>
    {process.env.NODE_ENV === 'development' && (
      <details style={{ marginTop: '20px', textAlign: 'right', maxWidth: '80%' }}>
        <summary>تفاصيل الخطأ (للمطورين)</summary>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '14px',
          textAlign: 'left',
          direction: 'ltr'
        }}>
          {error?.toString()}
        </pre>
      </details>
    )}
  </div>
);

// جذر التطبيق
const Root = () => (
  <React.StrictMode>
    <BrowserRouter>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <React.Suspense fallback={<LoadingSpinner />}>
              <App />
            </React.Suspense>
          </ErrorBoundary>
        </ThemeProvider>
      </I18nextProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// عرض التطبيق
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<Root />);

// إضافة أنيميشن الدوران
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
