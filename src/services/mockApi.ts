import type {
  SessionResponse,
  PrepareUploadRequest,
  PrepareUploadResponse,
  CompleteUploadRequest,
  CompleteUploadResponse,
  GenerateRequest,
  GenerateResponse,
  JobStatusResponse,
  UserJobsResponse,
  User
} from '../types/api';

const MOCK_DELAY = 800;
const SAMPLE_PORTRAIT_URL = 'https://images.pexels.com/photos/1416736/pexels-photo-1416736.jpeg?auto=compress&cs=tinysrgb&w=800';

class MockApiService {
  private currentUser: User | null = null;
  private jobs: Map<string, any> = new Map();

  private delay(ms: number = MOCK_DELAY): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private generateId(prefix: string): string {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async checkSession(): Promise<SessionResponse> {
    await this.delay(300);

    const stored = localStorage.getItem('mock_user');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return { ok: true, user: this.currentUser };
    }

    return { ok: false, error: 'not_authenticated' };
  }

  async setMockUser(provider: string): Promise<User> {
    await this.delay(500);

    const mockUser: User = {
      id: this.generateId('user'),
      name: `Test User (${provider})`,
      email: `user+${provider}@babyaura.test`,
      avatarUrl: `https://ui-avatars.com/api/?name=${provider}&background=FF9AC1&color=fff`
    };

    this.currentUser = mockUser;
    localStorage.setItem('mock_user', JSON.stringify(mockUser));
    localStorage.setItem('mock_auth_token', this.generateId('token'));

    return mockUser;
  }

  async logout(): Promise<void> {
    await this.delay(300);
    this.currentUser = null;
    localStorage.removeItem('mock_user');
    localStorage.removeItem('mock_auth_token');
  }

  async prepareUpload(data: PrepareUploadRequest): Promise<PrepareUploadResponse> {
    await this.delay();

    if (!this.currentUser) {
      return { ok: false, error: 'not_authenticated' };
    }

    const assetKey = `uploads/${this.currentUser.id}/${Date.now()}-${data.filename}`;
    const uploadUrl = `https://s3.mock.amazonaws.com/babyaura/${assetKey}?signature=mock`;

    return {
      ok: true,
      uploadUrl,
      assetKey,
      expiresIn: 3600
    };
  }

  async uploadToS3(url: string, file: File): Promise<void> {
    await this.delay(1200);
    console.log('Mock S3 upload:', url, file.name);
  }

  async completeUpload(data: CompleteUploadRequest): Promise<CompleteUploadResponse> {
    await this.delay();

    if (!this.currentUser) {
      return { ok: false, error: 'not_authenticated' };
    }

    const fileId = this.generateId('file');
    const cdnUrl = `https://cdn.babyaura.mock/${data.assetKey}`;

    return {
      ok: true,
      file: {
        id: fileId,
        url: cdnUrl,
        width: 2048,
        height: 1536,
        size: 241234,
        mimeType: 'image/jpeg'
      }
    };
  }

  async uploadImage(file: File): Promise<string> {
    const prepareResponse = await this.prepareUpload({
      filename: file.name,
      contentType: file.type,
      size: file.size
    });

    if (!prepareResponse.ok || !prepareResponse.uploadUrl || !prepareResponse.assetKey) {
      throw new Error(prepareResponse.error || 'Failed to prepare upload');
    }

    await this.uploadToS3(prepareResponse.uploadUrl, file);

    const completeResponse = await this.completeUpload({
      assetKey: prepareResponse.assetKey,
      filename: file.name
    });

    if (!completeResponse.ok || !completeResponse.file) {
      throw new Error(completeResponse.error || 'Failed to complete upload');
    }

    return completeResponse.file.url;
  }

  async createGeneration(data: GenerateRequest): Promise<GenerateResponse> {
    await this.delay();

    if (!this.currentUser) {
      return { ok: false, error: 'login_required' };
    }

    const jobId = this.generateId('job');
    const job = {
      id: jobId,
      status: 'queued' as const,
      createdAt: new Date().toISOString(),
      fileUrl: data.fileUrl,
      template: data.template,
      prompt: data.prompt
    };

    this.jobs.set(jobId, job);

    setTimeout(() => {
      const existingJob = this.jobs.get(jobId);
      if (existingJob) {
        this.jobs.set(jobId, {
          ...existingJob,
          status: 'processing',
          progress: 30
        });
      }
    }, 2000);

    setTimeout(() => {
      const existingJob = this.jobs.get(jobId);
      if (existingJob) {
        this.jobs.set(jobId, {
          ...existingJob,
          status: 'processing',
          progress: 65
        });
      }
    }, 4000);

    setTimeout(() => {
      const existingJob = this.jobs.get(jobId);
      if (existingJob) {
        this.jobs.set(jobId, {
          ...existingJob,
          status: 'completed',
          progress: 100,
          result: {
            url: SAMPLE_PORTRAIT_URL,
            variants: {
              print: SAMPLE_PORTRAIT_URL,
              thumbnail: SAMPLE_PORTRAIT_URL
            },
            width: 2048,
            height: 2048
          },
          updatedAt: new Date().toISOString()
        });
      }
    }, 6000);

    return { ok: true, job };
  }

  async getJobStatus(jobId: string): Promise<JobStatusResponse> {
    await this.delay(500);

    const job = this.jobs.get(jobId);
    if (!job) {
      return { ok: false, error: 'job_not_found' };
    }

    return { ok: true, job };
  }

  async getUserJobs(): Promise<UserJobsResponse> {
    await this.delay();

    if (!this.currentUser) {
      return { ok: false, error: 'not_authenticated' };
    }

    const jobs = Array.from(this.jobs.values()).map(job => ({
      id: job.id,
      template: job.template,
      status: job.status,
      createdAt: job.createdAt,
      result: job.result
    }));

    return { ok: true, jobs };
  }

  async pollJobStatus(
    jobId: string,
    onProgress?: (job: any) => void,
    maxAttempts = 60,
    intervalMs = 3000
  ): Promise<any> {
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

export const mockApi = new MockApiService();
