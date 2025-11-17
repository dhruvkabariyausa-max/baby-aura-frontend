import type {
  SessionResponse,
  PrepareUploadRequest,
  PrepareUploadResponse,
  CompleteUploadRequest,
  CompleteUploadResponse,
  GenerateRequest,
  GenerateResponse,
  JobStatusResponse,
  UserJobsResponse
} from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.babyaura.com';

class ApiService {
  private async request<T>(
    path: string,
    options: RequestInit = {},
    timeout: number = 10000
  ): Promise<T> {
    const url = `${API_BASE_URL}${path}`;

    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Create abort controller for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      // Ensure credentials is always included and not overridden
      const fetchOptions: RequestInit = {
        method: options.method || 'GET',
        credentials: 'include', // CRITICAL: Include cookies for session
        headers: {
          ...defaultHeaders,
          ...(options.headers || {}),
        },
        signal: controller.signal,
      };

      if (options.body) {
        fetchOptions.body = options.body;
      }

      const response = await fetch(url, fetchOptions);

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        let errorData;

        try {
          errorData = JSON.parse(errorText);
        } catch {
          throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
        }

        throw new Error(errorData.error || errorData.message || 'Request failed');
      }

      return response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(`Request timeout: ${path} took longer than ${timeout}ms`);
      }
      throw error;
    }
  }

  async checkSession(): Promise<SessionResponse> {
    return this.request<SessionResponse>('/api/auth/session');
  }

  async prepareUpload(data: PrepareUploadRequest): Promise<PrepareUploadResponse> {
    return this.request<PrepareUploadResponse>('/api/upload/prepare', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async uploadToS3(url: string, file: File): Promise<void> {
    const response = await fetch(url, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to upload file to S3');
    }
  }

  async completeUpload(data: CompleteUploadRequest): Promise<CompleteUploadResponse> {
    return this.request<CompleteUploadResponse>('/api/upload/complete', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createGeneration(data: GenerateRequest): Promise<GenerateResponse> {
    return this.request<GenerateResponse>('/api/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getJobStatus(jobId: string): Promise<JobStatusResponse> {
    return this.request<JobStatusResponse>(`/api/generate/status/${jobId}`);
  }

  async getUserJobs(): Promise<UserJobsResponse> {
    return this.request<UserJobsResponse>('/api/user/jobs');
  }

  async uploadImage(file: File): Promise<string> {
    const prepareData: PrepareUploadRequest = {
      filename: file.name,
      contentType: file.type,
      size: file.size,
    };

    const prepareResponse = await this.prepareUpload(prepareData);

    if (!prepareResponse.ok || !prepareResponse.uploadUrl || !prepareResponse.assetKey) {
      throw new Error(prepareResponse.error || 'Failed to prepare upload');
    }

    await this.uploadToS3(prepareResponse.uploadUrl, file);

    const completeResponse = await this.completeUpload({
      assetKey: prepareResponse.assetKey,
      filename: file.name,
    });

    if (!completeResponse.ok || !completeResponse.file) {
      throw new Error(completeResponse.error || 'Failed to complete upload');
    }

    return completeResponse.file.url;
  }

  async pollJobStatus(
    jobId: string,
    onProgress?: (job: JobStatusResponse['job']) => void,
    maxAttempts = 60,
    intervalMs = 3000
  ): Promise<JobStatusResponse['job']> {
    let attempts = 0;

    while (attempts < maxAttempts) {
      const response = await this.getJobStatus(jobId);

      if (!response.ok || !response.job) {
        throw new Error(response.error || 'Failed to get job status');
      }

      const { job } = response;

      if (onProgress) {
        onProgress(job);
      }

      if (job.status === 'completed') {
        return job;
      }

      if (job.status === 'failed') {
        throw new Error(job.errorMessage || 'Generation failed');
      }

      await new Promise(resolve => setTimeout(resolve, intervalMs));
      attempts++;
    }

    throw new Error('Generation timeout: Job took too long to complete');
  }
}

export const api = new ApiService();
