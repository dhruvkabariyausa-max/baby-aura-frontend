# BabyAura API Integration Documentation

## Overview

This document describes the complete API integration implemented in the BabyAura frontend application.

## Environment Configuration

Add the following to your `.env` file:

```env
VITE_API_BASE_URL=https://api.babyaura.com
```

For local development, you can override this:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Architecture

### Service Layer (`src/services/api.ts`)

The `ApiService` class provides a type-safe wrapper around all API endpoints with:
- Automatic credential inclusion for session management
- Centralized error handling
- TypeScript type definitions

### Type Definitions (`src/types/api.ts`)

Complete TypeScript interfaces for all API requests and responses.

### Authentication Context (`src/contexts/AuthContext.tsx`)

Manages user authentication state with:
- Session checking on app load
- OAuth provider redirects
- Logout functionality

## API Endpoints Implemented

### 1. Authentication

#### Check Session
```typescript
GET /api/auth/session
```

Called automatically on app load to restore user session.

#### Login (OAuth)
```typescript
// Redirects to OAuth provider
window.location.href = `/api/auth/{provider}`
```

Supported providers: `google`, `facebook`, `apple`

### 2. Image Upload

#### Prepare Upload
```typescript
POST /api/upload/prepare
Body: {
  filename: string,
  contentType: string,
  size: number
}
```

Returns pre-signed S3 URL for direct upload.

#### Upload to S3
Direct PUT request to pre-signed URL (no backend call).

#### Complete Upload
```typescript
POST /api/upload/complete
Body: {
  assetKey: string,
  filename: string
}
```

Returns permanent CDN URL for uploaded image.

### 3. Portrait Generation

#### Create Generation Job
```typescript
POST /api/generate
Body: {
  fileUrl: string,
  template: string,
  prompt?: string
}
```

Starts AI portrait generation, returns job ID.

#### Check Job Status
```typescript
GET /api/generate/status/:jobId
```

Returns current status: `queued`, `processing`, `completed`, or `failed`.

#### Poll Job Status
Automatic polling with configurable interval (default 3 seconds).

### 4. User History

#### Get Past Jobs
```typescript
GET /api/user/jobs
```

Returns list of user's previous portrait generations.

## Complete User Flow

### Step 1: User uploads photo
```typescript
// 1. Prepare upload
const prepareResponse = await api.prepareUpload({
  filename: file.name,
  contentType: file.type,
  size: file.size
});

// 2. Upload directly to S3
await api.uploadToS3(prepareResponse.uploadUrl, file);

// 3. Register uploaded file
const completeResponse = await api.completeUpload({
  assetKey: prepareResponse.assetKey,
  filename: file.name
});

const fileUrl = completeResponse.file.url;
```

### Step 2: Generate portrait
```typescript
// Start generation
const generateResponse = await api.createGeneration({
  fileUrl: uploadedFileUrl,
  template: 'birthday', // or 'classic', 'candid', 'minimal', 'fairy', 'custom'
  prompt: 'Optional custom prompt text'
});

const jobId = generateResponse.job.id;
```

### Step 3: Poll for completion
```typescript
// Automatic polling with progress callback
const completedJob = await api.pollJobStatus(
  jobId,
  (job) => {
    console.log(`Progress: ${job.progress}%`);
    console.log(`Status: ${job.status}`);
  }
);

const resultUrl = completedJob.result.url;
```

## State Management

### Form State (`usePortraitForm` hook)
- Stores image, template, and prompt
- Validates form completeness
- Persists to sessionStorage

### Auth State (`AuthContext`)
- User session management
- Authentication status
- Session persistence via cookies

### Upload State (Component-level)
- Tracks upload progress
- Manages file URLs
- Preview management

### Generation State (Component-level)
- Job status tracking
- Progress monitoring
- Result handling

## Error Handling

### Toast Notifications
User-friendly error messages displayed via toast system:
- Success: Green background
- Error: Red background
- Info: Blue background

### Error Types
1. **Upload Errors**: Invalid file type, size limit exceeded
2. **Authentication Errors**: Session expired, login required
3. **Generation Errors**: API failures, timeout, processing failures

### Retry Logic
Polling mechanism includes:
- Maximum attempts: 60 (default)
- Interval: 3 seconds
- Timeout error after ~3 minutes

## Security

### Session Management
- Credentials included automatically via `credentials: 'include'`
- Cookies managed by browser
- Secure, httpOnly cookies set by backend

### File Upload Security
- Pre-signed URLs with expiration
- Content-type validation
- Size limits enforced

### CORS
Backend must support:
```
Access-Control-Allow-Origin: <frontend-domain>
Access-Control-Allow-Credentials: true
```

## Testing Checklist

- [ ] Session check on app load
- [ ] OAuth login flow (all 3 providers)
- [ ] Image upload (all supported formats)
- [ ] Template selection and prompts
- [ ] Portrait generation with polling
- [ ] Error handling for failed uploads
- [ ] Error handling for failed generation
- [ ] Download functionality
- [ ] Logout and session cleanup
- [ ] Form state persistence
- [ ] Toast notifications display correctly

## Development Notes

### Mock vs Production
Currently configured for production API. For local development:

1. Set `VITE_API_BASE_URL` to local backend
2. Ensure backend CORS allows localhost
3. Mock responses available in `api.ts` for offline dev

### TypeScript
All API responses are fully typed. Use type imports:
```typescript
import type { User, Job, GenerateRequest } from '../types/api';
```

### Debugging
Enable console logging in `api.ts` request method for detailed debugging.

## API Method Reference

### ApiService Methods

```typescript
// Authentication
checkSession(): Promise<SessionResponse>

// Upload
prepareUpload(data: PrepareUploadRequest): Promise<PrepareUploadResponse>
uploadToS3(url: string, file: File): Promise<void>
completeUpload(data: CompleteUploadRequest): Promise<CompleteUploadResponse>
uploadImage(file: File): Promise<string> // Convenience method

// Generation
createGeneration(data: GenerateRequest): Promise<GenerateResponse>
getJobStatus(jobId: string): Promise<JobStatusResponse>
pollJobStatus(jobId: string, onProgress?: callback): Promise<Job>

// User
getUserJobs(): Promise<UserJobsResponse>
```

## Support

For backend API issues, check:
1. Network tab in browser DevTools
2. Console errors
3. Backend logs
4. API base URL configuration
