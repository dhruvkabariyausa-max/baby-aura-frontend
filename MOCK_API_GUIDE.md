# BabyAura Mock API Implementation Guide

## Overview

This guide documents the complete mock API implementation with popup-based OAuth authentication. All APIs are simulated locally for development and testing without requiring a backend server.

## Mock Implementation Features

### ✅ Fully Simulated APIs
- **Session Management** - User sessions stored in sessionStorage
- **OAuth Authentication** - Popup-based social login (Google, Facebook, Apple)
- **Image Upload** - Simulated S3 pre-signed URL flow
- **Portrait Generation** - Mock job queue with progress tracking
- **User History** - Local job storage

### ✅ Realistic Behavior
- Configurable delays (default 800ms)
- Progressive job status updates (queued → processing → completed)
- Progress percentage tracking (0% → 30% → 65% → 100%)
- Sample portrait output from Pexels
- Error simulation capability

## Architecture

### Files Structure
```
src/
├── services/
│   ├── mockApi.ts          # Mock API service (all endpoints)
│   ├── authPopup.ts        # Popup OAuth flow handler
│   └── api.ts              # Real API service (for future use)
├── pages/
│   ├── AuthMock.tsx        # OAuth consent screen simulator
│   └── AuthSuccess.tsx     # OAuth callback page
├── contexts/
│   └── AuthContext.tsx     # Auth state management (uses mockApi)
└── types/
    └── api.ts              # TypeScript interfaces
```

## OAuth Popup Flow

### How It Works

1. **User clicks "Continue with [Provider]"**
   ```typescript
   await login('google')
   ```

2. **Popup window opens**
   - URL: `/auth/mock/google`
   - Centered, 500x600px
   - State parameter for CSRF protection

3. **Mock OAuth page displays**
   - Simulates provider consent screen
   - Shows authentication progress
   - Auto-redirects after 1.5 seconds

4. **Callback page processes result**
   - URL: `/auth/success?status=ok`
   - Sends `postMessage` to parent window
   - Closes automatically

5. **Parent window receives message**
   - Type: `OAUTH_SUCCESS` or `OAUTH_ERROR`
   - Calls `checkSession()` to update user state
   - Restores previous form data

### Code Example

```typescript
// In AuthContext
const login = async (provider: OAuthProvider) => {
  try {
    // Opens popup and waits for completion
    await authPopup.openAuthPopup(provider);

    // Session is now established
    await checkSession();
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

## Mock API Endpoints

### Authentication

#### Check Session
```typescript
await mockApi.checkSession()
// Returns: { ok: true, user: { id, name, email, avatarUrl } }
```

#### Set Mock User (Internal)
```typescript
await mockApi.setMockUser('google')
// Creates mock user and stores in sessionStorage
```

#### Logout
```typescript
await mockApi.logout()
// Clears session data
```

### Image Upload

#### Prepare Upload
```typescript
await mockApi.prepareUpload({
  filename: 'baby.jpg',
  contentType: 'image/jpeg',
  size: 241234
})
// Returns: { ok: true, uploadUrl, assetKey, expiresIn: 3600 }
```

#### Upload to S3 (Simulated)
```typescript
await mockApi.uploadToS3(uploadUrl, file)
// Simulates 1.2 second upload delay
```

#### Complete Upload
```typescript
await mockApi.completeUpload({
  assetKey: 'uploads/user_123/baby.jpg',
  filename: 'baby.jpg'
})
// Returns: { ok: true, file: { id, url, width, height, size, mimeType } }
```

#### Convenience Method
```typescript
const fileUrl = await mockApi.uploadImage(file)
// Handles entire upload flow, returns CDN URL
```

### Portrait Generation

#### Create Generation
```typescript
await mockApi.createGeneration({
  fileUrl: 'https://cdn.mock/...',
  template: 'birthday',
  prompt: 'Optional custom prompt'
})
// Returns: { ok: true, job: { id, status: 'queued', createdAt } }
```

#### Get Job Status
```typescript
await mockApi.getJobStatus(jobId)
// Returns: { ok: true, job: { id, status, progress, result, ... } }
```

#### Poll for Completion
```typescript
const job = await mockApi.pollJobStatus(
  jobId,
  (progressJob) => {
    console.log(`Progress: ${progressJob.progress}%`);
    console.log(`Status: ${progressJob.status}`);
  },
  60,    // max attempts
  3000   // interval ms
)
// Returns completed job with result.url
```

### Job Status Progression

The mock API automatically progresses jobs through stages:

| Time | Status | Progress |
|------|--------|----------|
| 0s | queued | 0% |
| 2s | processing | 30% |
| 4s | processing | 65% |
| 6s | completed | 100% |

Result URL: `https://images.pexels.com/photos/1416736/...`

### User History

```typescript
await mockApi.getUserJobs()
// Returns: { ok: true, jobs: [...] }
```

## State Persistence

### SessionStorage Keys

| Key | Purpose | Format |
|-----|---------|--------|
| `mock_user` | Current user object | JSON |
| `mock_auth_token` | Authentication token | String |
| `oauth_state` | CSRF protection | String (temporary) |
| `oauth_provider` | Current provider | String (temporary) |
| `babyaura_form_state` | Form data | JSON |
| `babyaura_image_preview` | Image preview data URL | String |
| `babyaura_file_url` | Uploaded file CDN URL | String |

### Data Flow

```
User uploads image
  → Local preview stored in sessionStorage
  → If authenticated: upload starts automatically
  → CDN URL stored in sessionStorage

User selects template
  → Form state updated
  → Default prompt loaded

User clicks generate
  → If not authenticated: show login modal
  → After login: previous state restored
  → Generation continues with preserved data
```

## Switching to Real APIs

When backend is ready, simply:

1. **Update imports in AuthContext**
   ```typescript
   // Change from:
   import { mockApi } from '../services/mockApi';

   // To:
   import { api } from '../services/api';
   ```

2. **Update imports in AppPage**
   ```typescript
   // Change from:
   import { mockApi } from '../services/mockApi';

   // To:
   import { api } from '../services/api';
   ```

3. **Update Auth Flow**
   ```typescript
   // Change from:
   await authPopup.openAuthPopup(provider);

   // To:
   const authUrl = `${API_BASE_URL}/api/auth/oauth/${provider}/start`;
   window.location.href = authUrl;
   ```

4. **Update environment variable**
   ```env
   VITE_API_BASE_URL=https://api.babyaura.com
   ```

The real API service (`src/services/api.ts`) is already implemented and ready to use!

## Testing the Mock Flow

### 1. Test Authentication
- Click "Continue with Google/Facebook/Apple"
- Popup opens showing mock OAuth screen
- Popup closes automatically
- User avatar appears in header
- User can logout from dropdown

### 2. Test Upload
- Select an image file
- Preview displays centered
- If logged in, auto-upload starts
- Success toast appears
- File URL stored in state

### 3. Test Generation
- Upload image
- Select template (prompt auto-fills)
- Edit prompt if desired
- Click "Generate My Portrait"
- Progress bar shows 0% → 30% → 65% → 100%
- Sample portrait displays
- Download button works

### 4. Test State Persistence
- Upload image and select template
- Logout
- Login again
- Previous image and template restored
- Can continue generation

## Configuration

### Delays (in mockApi.ts)
```typescript
const MOCK_DELAY = 800;           // General API delay
const UPLOAD_DELAY = 1200;         // S3 upload simulation
const JOB_PROGRESS_DELAYS = [2000, 4000, 6000]; // Progress stages
```

### Sample Images
```typescript
const SAMPLE_PORTRAIT_URL = 'https://images.pexels.com/photos/1416736/...';
```

### Popup Dimensions (in authPopup.ts)
```typescript
width: 500,
height: 600
```

## Error Simulation

To test error handling, modify mockApi.ts:

```typescript
// Simulate upload failure
async uploadImage(file: File): Promise<string> {
  throw new Error('Upload failed');
}

// Simulate generation failure
setTimeout(() => {
  this.jobs.set(jobId, {
    ...existingJob,
    status: 'failed',
    errorMessage: 'AI service unavailable'
  });
}, 4000);
```

## Known Limitations

1. **No server-side validation** - All validation is client-side
2. **No persistent storage** - Data cleared on browser refresh (except sessionStorage)
3. **Single browser tab** - Jobs not shared across tabs
4. **No file processing** - Images not actually processed
5. **Fixed output** - Always returns same sample portrait

## Troubleshooting

### Popup Blocked
- Check browser popup blocker settings
- User must initiate action (not auto-triggered)

### State Not Restored
- Check sessionStorage in DevTools
- Verify keys are being set/retrieved
- Check for sessionStorage.clear() calls

### Build Errors
- Ensure imports use `mockApi` not `api`
- Check file paths are correct
- Verify all types are imported from `types/api`

## Production Readiness

When ready for production:
1. ✅ Replace mock services with real API
2. ✅ Remove mock OAuth pages
3. ✅ Update OAuth to use real provider endpoints
4. ✅ Configure real S3 uploads
5. ✅ Set up actual AI generation service
6. ✅ Implement server-side session management
7. ✅ Add proper error logging and monitoring

All production code is already in `src/services/api.ts` and ready to use!
