import { useEffect, useState } from 'react';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { api } from '../services/api';

export function AuthSuccess() {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const statusParam = params.get('status');
    const state = params.get('state');
    const error = params.get('error');

    const notifyParent = (success: boolean) => {
      // Set storage - parent window polls this
      sessionStorage.setItem('oauth_auth_status', success ? 'success' : 'error');

      // Try postMessage if possible
      try {
        if (window.opener) {
          window.opener.postMessage(
            { type: success ? 'OAUTH_SUCCESS' : 'OAUTH_ERROR' },
            window.location.origin
          );
        }
      } catch (e) {
        // Ignore - storage will be used
      }

      // Close after short delay
      setTimeout(() => {
        try {
          window.close();
        } catch (e) {
          // Ignore
        }
      }, 500);
    };

    // Handle explicit error parameter
    if (error) {
      setStatus('error');
      notifyParent(false);
      return;
    }

    // Handle explicit status parameter
    if (statusParam === 'ok') {
      setStatus('ok');
      notifyParent(true);
      return;
    }

    if (statusParam === 'error') {
      setStatus('error');
      notifyParent(false);
      return;
    }

    // If we have a state parameter, verify authentication
    if (state) {
      const verifyAuth = async () => {
        try {
          const response = await api.checkSession();
          if (response.ok && response.user) {
            setStatus('ok');
            notifyParent(true);
          } else {
            setStatus('error');
            notifyParent(false);
          }
        } catch (error) {
          console.error('Failed to verify authentication:', error);
          setStatus('error');
          notifyParent(false);
        }
      };

      verifyAuth();
    } else {
      // No state or status - assume error
      setStatus('error');
      notifyParent(false);
    }
  }, []);

  const params = new URLSearchParams(window.location.search);
  const statusParam = params.get('status');
  const displayStatus = status || statusParam;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9] flex items-center justify-center p-6">
      <div className="text-center">
        {displayStatus === 'ok' ? (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-[#2E2E2E] mb-2">Login Successful!</h1>
            <p className="text-[#2E2E2E]/70">Redirecting you back...</p>
          </>
        ) : displayStatus === 'error' ? (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-2xl font-bold text-[#2E2E2E] mb-2">Login Failed</h1>
            <p className="text-[#2E2E2E]/70">Please try again</p>
          </>
        ) : (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[#FFD6E0] rounded-full mb-4">
              <Loader2 className="w-10 h-10 text-[#FF9AC1] animate-spin" />
            </div>
            <h1 className="text-2xl font-bold text-[#2E2E2E] mb-2">Processing...</h1>
            <p className="text-[#2E2E2E]/70">Please wait</p>
          </>
        )}
      </div>
    </div>
  );
}
