import { useEffect, useState } from 'react';
import { mockApi } from '../services/mockApi';
import { Loader2 } from 'lucide-react';

export function AuthMock() {
  const [provider, setProvider] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirectUri = params.get('redirect_uri');
    const state = params.get('state');
    const providerMatch = window.location.pathname.match(/\/auth\/mock\/(\w+)/);
    const detectedProvider = providerMatch ? providerMatch[1] : 'unknown';

    setProvider(detectedProvider);

    const simulateOAuth = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        await mockApi.setMockUser(detectedProvider);

        const successUrl = `${redirectUri}?status=ok&state=${state}`;
        window.location.href = successUrl;
      } catch (error) {
        console.error('Mock OAuth error:', error);
        const errorUrl = `${redirectUri}?status=error&state=${state}`;
        window.location.href = errorUrl;
      }
    };

    simulateOAuth();
  }, []);

  const providerNames: Record<string, string> = {
    google: 'Google',
    facebook: 'Facebook',
    apple: 'Apple'
  };

  const providerColors: Record<string, string> = {
    google: 'from-blue-500 to-blue-600',
    facebook: 'from-blue-600 to-blue-700',
    apple: 'from-gray-800 to-black'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${providerColors[provider] || 'from-[#FFD6E0] to-[#FF9AC1]'} rounded-full mb-6 shadow-lg`}>
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>

        <h1 className="text-3xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
          Connecting to {providerNames[provider] || 'OAuth Provider'}
        </h1>

        <p className="text-lg text-[#2E2E2E]/70 mb-6">
          Authenticating your account...
        </p>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#FFD6E0]">
          <p className="text-sm text-[#2E2E2E]/60 mb-4">
            This is a simulated OAuth flow for development.
          </p>
          <div className="space-y-2 text-left text-xs text-[#2E2E2E]/50">
            <p>✓ Redirecting to {providerNames[provider]}</p>
            <p>✓ Validating credentials</p>
            <p>✓ Creating session</p>
            <p className="animate-pulse">→ Completing authentication...</p>
          </div>
        </div>

        <p className="text-xs text-[#2E2E2E]/40 mt-6">
          Please do not close this window
        </p>
      </div>
    </div>
  );
}
