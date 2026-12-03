import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default → Sign In */}
        <Route path="/" element={<Navigate to="/sign-in" replace />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Placeholder routes referenced in forms */}
        <Route path="/forgot-password" element={<ForgotPwd />} />

        {/* After auth redirect target — replace with real dashboard page later */}
        <Route path="/seller/dashboard" element={<Placeholder title="Seller Dashboard" />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/sign-in" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/* ── Minimal placeholder screens ── */
function Placeholder({ title }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#1a1f35', color: 'white', gap: 16, fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{ fontSize: 48 }}>🎨</div>
      <h2 style={{ fontSize: 24, fontWeight: 700 }}>{title}</h2>
      <p style={{ opacity: 0.6, fontSize: 14 }}>Coming soon — connect your backend to unlock this page.</p>
      <a href="/sign-in" style={{
        marginTop: 8, padding: '12px 24px', background: '#1B2D4F',
        color: 'white', borderRadius: 50, fontWeight: 600, textDecoration: 'none',
        border: '1.5px solid rgba(255,255,255,0.15)'
      }}>← Back to Sign In</a>
    </div>
  );
}

function ForgotPwd() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#1a1f35', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
      backgroundSize: '22px 22px', padding: 24
    }}>
      <div style={{
        background: '#FAF7F2', borderRadius: 20, padding: '36px 28px',
        maxWidth: 380, width: '100%', textAlign: 'center',
        fontFamily: 'Inter, sans-serif', boxShadow: '0 8px 40px rgba(27,45,79,0.14)'
      }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>🔑</div>
        <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 26, color: '#1B2D4F', marginBottom: 10 }}>
          Forgot your Studio Key?
        </h2>
        <p style={{ fontSize: 14, color: '#5C5047', marginBottom: 24, lineHeight: 1.6 }}>
          Password reset will be available once the backend is connected. Contact the guild administrator.
        </p>
        <a href="/sign-in" style={{
          display: 'inline-block', padding: '12px 28px', background: '#1B2D4F',
          color: 'white', borderRadius: 50, fontWeight: 600, fontSize: 14, textDecoration: 'none'
        }}>← Back to Sign In</a>
      </div>
    </div>
  );
}
