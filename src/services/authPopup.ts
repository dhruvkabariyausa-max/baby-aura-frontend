export type OAuthProvider = 'google' | 'facebook' | 'apple';

interface PopupOptions {
  width?: number;
  height?: number;
}

export class AuthPopupService {
  private popup: Window | null = null;
  private messageListener: ((event: MessageEvent) => void) | null = null;
  private storageListener: ((event: StorageEvent) => void) | null = null;
  private checkClosedInterval: number | null = null;
  private resolved = false;

  openAuthPopup(
    provider: OAuthProvider,
    options: PopupOptions = {}
  ): Promise<{ success: boolean; provider: OAuthProvider }> {
    return new Promise((resolve, reject) => {
      this.resolved = false;
      const width = options.width || 500;
      const height = options.height || 600;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;

      const redirectUri = `${window.location.origin}/auth/success`;
      const state = this.generateState();

      sessionStorage.setItem('oauth_state', state);
      sessionStorage.setItem('oauth_provider', provider);

      console.log('redirectUri', redirectUri);

      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.babyaura.com';
      const authUrl = `${API_BASE_URL}/api/auth/oauth/${provider}/start/?redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`;

      this.popup = window.open(
        authUrl,
        `${provider}-login`,
        `width=${width},height=${height},left=${left},top=${top},resizable,scrollbars=yes,status=1`
      );

      this.messageListener = (event: MessageEvent) => {
        console.log('authPopup: Received message event', event.origin, event.data);
        // Only accept messages from same origin (security)
        if (event.origin !== window.location.origin) {
          console.log('authPopup: Rejecting message from different origin:', event.origin);
          return;
        }

        if (event.data?.type === 'OAUTH_SUCCESS') {
          console.log('authPopup: Received OAUTH_SUCCESS, resolving');
          this.resolved = true;
          this.cleanup();
          resolve({ success: true, provider });
        } else if (event.data?.type === 'OAUTH_ERROR') {
          console.log('authPopup: Received OAUTH_ERROR, rejecting');
          this.resolved = true;
          this.cleanup();
          reject(new Error('OAuth authentication failed'));
        }
      };

      window.addEventListener('message', this.messageListener);

      // Also listen for storage events (fallback for COOP issues)
      this.storageListener = (event: StorageEvent) => {
        if (event.key === 'oauth_auth_status' && !this.resolved) {
          const authStatus = event.newValue;
          if (authStatus === 'success') {
            this.resolved = true;
            this.cleanup();
            resolve({ success: true, provider });
          } else if (authStatus === 'error') {
            this.resolved = true;
            this.cleanup();
            reject(new Error('OAuth authentication failed'));
          }
        }
      };
      window.addEventListener('storage', this.storageListener);

      if (!this.popup) {
        setTimeout(() => {
          if (!this.resolved) {
            this.cleanup();
            reject(new Error('Failed to open popup window. Please check popup blocker.'));
          }
        }, 200);
        return;
      }

      // Poll for auth completion via storage (primary method - works with COOP)
      this.checkClosedInterval = window.setInterval(() => {
        const authStatus = sessionStorage.getItem('oauth_auth_status');
        if (authStatus && !this.resolved) {
          sessionStorage.removeItem('oauth_auth_status');
          this.resolved = true;
          this.cleanup();
          if (authStatus === 'success') {
            resolve({ success: true, provider });
          } else {
            reject(new Error('OAuth authentication failed'));
          }
        }
      }, 200);
    });
  }

  private generateState(): string {
    return Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);
  }

  private cleanup() {
    if (this.messageListener) {
      window.removeEventListener('message', this.messageListener);
      this.messageListener = null;
    }

    if (this.storageListener) {
      window.removeEventListener('storage', this.storageListener);
      this.storageListener = null;
    }

    if (this.checkClosedInterval) {
      clearInterval(this.checkClosedInterval);
      this.checkClosedInterval = null;
    }

    // Don't try to close or check popup - COOP blocks it
    this.popup = null;

    sessionStorage.removeItem('oauth_state');
    sessionStorage.removeItem('oauth_provider');
    sessionStorage.removeItem('oauth_auth_status');
  }
}

export const authPopup = new AuthPopupService();
