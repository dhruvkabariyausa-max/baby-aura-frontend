export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface SessionResponse {
  ok: boolean;
  user?: User;
  error?: string;
}

export interface PrepareUploadRequest {
  filename: string;
  contentType: string;
  size: number;
}

export interface PrepareUploadResponse {
  ok: boolean;
  uploadUrl?: string;
  assetKey?: string;
  expiresIn?: number;
  error?: string;
}

export interface CompleteUploadRequest {
  assetKey: string;
  filename: string;
}

export interface UploadedFile {
  id: string;
  url: string;
  width: number;
  height: number;
  size: number;
  mimeType: string;
}

export interface CompleteUploadResponse {
  ok: boolean;
  file?: UploadedFile;
  error?: string;
}

export interface GenerateRequest {
  fileUrl: string;
  template: string;
  prompt?: string;
}

export interface Job {
  id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress?: number;
  createdAt?: string;
  updatedAt?: string;
  result?: {
    url: string;
    variants?: {
      print?: string;
      thumbnail?: string;
    };
    width?: number;
    height?: number;
  };
  errorMessage?: string;
}

export interface GenerateResponse {
  ok: boolean;
  job?: Job;
  error?: string;
}

export interface JobStatusResponse {
  ok: boolean;
  job?: Job;
  error?: string;
}

export interface UserJobsResponse {
  ok: boolean;
  jobs?: Array<{
    id: string;
    template: string;
    status: string;
    createdAt: string;
    result?: {
      url: string;
    };
  }>;
  error?: string;
}

export interface ApiError {
  ok: false;
  error: string;
  message?: string;
}
