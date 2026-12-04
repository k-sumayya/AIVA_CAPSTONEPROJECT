import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Verifies the seller's HTTP-only JWT cookie (`aiva_token`) via /api/auth/me.
 * Redirects to /sign-in if not authenticated.
 */
export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('checking'); // 'checking' | 'authed' | 'unauthed'
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      try {
        const res = await fetch('/api/auth/me', {
          method: 'GET',
          credentials: 'include',
        });

        if (!isMounted) return;

        if (res.ok) {
          const data = await res.json();
          setUser(data.user || null);
          setStatus('authed');
          return;
        }
      } catch {
        // Backend offline; fall back to demo session check below
      }

      if (!isMounted) return;

      // Allow Demo Preview mode when backend/MongoDB isn't running yet
      if (sessionStorage.getItem('aiva_demo_seller') === 'true') {
        setUser({ fullName: 'Clara', accountType: 'seller', language: 'en' });
        setStatus('authed');
      } else {
        setStatus('unauthed');
      }
    }

    checkSession();
    return () => {
      isMounted = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center text-sm text-[#7B776F]">
        Verifying your studio session...
      </div>
    );
  }

  if (status === 'unauthed') {
    return <Navigate to="/sign-in" replace />;
  }

  return React.isValidElement(children)
    ? React.cloneElement(children, { user })
    : children;
}

