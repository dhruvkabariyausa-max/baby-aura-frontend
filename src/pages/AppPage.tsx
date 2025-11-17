import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { UploadSection } from '../components/UploadSection';
import { TemplateSelector, templatePrompts } from '../components/TemplateSelector';
import { PromptEditor } from '../components/PromptEditor';
import { AuthModal } from '../components/AuthModal';
import { ResultPreview } from '../components/ResultPreview';
import { Toast } from '../components/Toast';
import { useAuth } from '../contexts/AuthContext';
import { usePortraitForm } from '../hooks/usePortraitForm';
import { useToast } from '../hooks/useToast';
import { api } from '../services/api';
import { Loader2, Sparkles } from 'lucide-react';
import type { Job } from '../types/api';

export function AppPage() {
  const { isAuthenticated } = useAuth();
  const {
    formData,
    setImage,
    setTemplate,
    setCustomPrompt,
    clearForm,
    isFormValid
  } = usePortraitForm();

  const { toast, hideToast, success, error, info } = useToast();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string>('');
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem('babyaura_image_preview');
    if (stored) {
      setImagePreview(stored);
    }
    const storedUrl = sessionStorage.getItem('babyaura_file_url');
    if (storedUrl) {
      setUploadedFileUrl(storedUrl);
    }
  }, []);

  useEffect(() => {
    if (formData.template && formData.template !== 'custom') {
      const defaultPrompt = templatePrompts[formData.template] || '';
      if (formData.customPrompt !== defaultPrompt) {
        setCustomPrompt(defaultPrompt);
      }
    } else if (formData.template === 'custom' && formData.customPrompt === '') {
      setCustomPrompt('');
    }
  }, [formData.template]);

  const handleImageSelect = async (file: File, name: string) => {
    setImage(file, name);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const preview = reader.result as string;
        setImagePreview(preview);
        sessionStorage.setItem('babyaura_image_preview', preview);
      };
      reader.readAsDataURL(file);

      if (isAuthenticated) {
        setIsUploading(true);
        try {
          info('Uploading image...');
          const fileUrl = await api.uploadImage(file);
          setUploadedFileUrl(fileUrl);
          sessionStorage.setItem('babyaura_file_url', fileUrl);
          success('Image uploaded successfully!');
        } catch (err) {
          error(`Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
          console.error('Upload error:', err);
        } finally {
          setIsUploading(false);
        }
      }
    } else {
      setImagePreview('');
      setUploadedFileUrl('');
      sessionStorage.removeItem('babyaura_image_preview');
      sessionStorage.removeItem('babyaura_file_url');
    }
  };

  const handleTemplateSelect = (template: string) => {
    setTemplate(template);
    if (template !== 'custom') {
      setCustomPrompt(templatePrompts[template] || '');
    } else {
      setCustomPrompt('');
    }
  };

  const handleGenerate = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    if (!formData.image && !uploadedFileUrl && !imagePreview) {
      error('Please upload an image first');
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    try {
      let fileUrl = uploadedFileUrl;

      if (!fileUrl && formData.image) {
        info('Uploading image...');
        fileUrl = await api.uploadImage(formData.image);
        setUploadedFileUrl(fileUrl);
        sessionStorage.setItem('babyaura_file_url', fileUrl);
      }

      if (!fileUrl) {
        error('Unable to process image. Please upload again.');
        setIsGenerating(false);
        return;
      }

      info('Starting photo generation...');

      const generateResponse = await api.createGeneration({
        fileUrl,
        template: formData.template,
        prompt: formData.customPrompt || undefined
      });

      if (!generateResponse.ok || !generateResponse.job) {
        throw new Error(generateResponse.error || 'Failed to start generation');
      }

      setCurrentJob(generateResponse.job);
      info('Generation in progress...');

      const completedJob = await api.pollJobStatus(
        generateResponse.job.id,
        (job) => {
          setCurrentJob(job);
          if (job.progress !== undefined) {
            setProgress(job.progress);
          }
        }
      );

      if (completedJob.result?.url) {
        setGeneratedImage(completedJob.result.url);
        setIsSuccess(true);
        success('Your photo is ready!');
      } else {
        throw new Error('No result URL in completed job');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      error(`Generation failed: ${errorMessage}`);
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
      setProgress(0);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `babyaura-photo-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      success('Photo downloaded!');
    } catch (err) {
      error('Download failed. Please try again.');
      console.error('Download error:', err);
    }
  };

  const handleCreateAnother = () => {
    clearForm();
    setImagePreview('');
    setUploadedFileUrl('');
    setGeneratedImage('');
    setIsSuccess(false);
    setCurrentJob(null);
    sessionStorage.removeItem('babyaura_image_preview');
    sessionStorage.removeItem('babyaura_file_url');
  };

  const getTemplateName = () => {
    const templates: Record<string, string> = {
      birthday: 'Birthday',
      classic: 'Classic',
      candid: 'Candid',
      minimal: 'Minimal',
      fairy: 'Fairy Tale'
    };
    return templates[formData.template] || '';
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9] pt-24 pb-16">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          {!isSuccess && !isGenerating && (
            <>
              <div className="text-center mb-12">
                <h1 className="text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
                  Create Your AI Baby Photo
                </h1>
                <p className="text-lg text-[#2E2E2E]/70">
                  Transform your baby's photo into a stunning photo in seconds
                </p>
              </div>

              <div className="space-y-12">
                <UploadSection
                  onImageSelect={handleImageSelect}
                  imageName={formData.imageName}
                  imagePreview={imagePreview}
                />

                {isUploading && (
                  <div className="text-center text-[#FF9AC1] font-semibold">
                    Uploading image...
                  </div>
                )}

                <TemplateSelector
                  selectedTemplate={formData.template}
                  onTemplateSelect={handleTemplateSelect}
                />

                {formData.template && (
                  <PromptEditor
                    prompt={formData.customPrompt}
                    onChange={setCustomPrompt}
                    templateName={formData.template !== 'custom' ? getTemplateName() : undefined}
                  />
                )}

                {(formData.image || imagePreview || uploadedFileUrl) && formData.template && formData.customPrompt && (
                  <div className="text-center animate-slideUp">
                    <button
                      onClick={handleGenerate}
                      disabled={isUploading}
                      className="inline-flex items-center justify-center gap-3 px-12 py-4 bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white text-lg font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      <Sparkles className="w-6 h-6" />
                      Generate My Photo
                    </button>
                    <p className="text-sm text-[#2E2E2E]/60 mt-4">
                      {!isAuthenticated && '🔒 You\'ll be asked to sign in to continue'}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          {isGenerating && (
            <div className="text-center py-20 animate-fadeIn">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full mb-6 animate-pulse">
                <Loader2 className="w-12 h-12 text-white animate-spin" />
              </div>
              <h2 className="text-3xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
                Creating Your Photo...
              </h2>
              <p className="text-lg text-[#2E2E2E]/70 max-w-md mx-auto mb-4">
                This usually takes less than a minute. We're applying AI magic to your photo!
              </p>
              {progress > 0 && (
                <div className="max-w-xs mx-auto">
                  <div className="h-2 bg-[#FFE8F0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-sm text-[#2E2E2E]/60 mt-2">{progress}% complete</p>
                </div>
              )}
              {currentJob && (
                <p className="text-sm text-[#2E2E2E]/50 mt-2">
                  Status: {currentJob.status}
                </p>
              )}
            </div>
          )}

          {isSuccess && generatedImage && (
            <ResultPreview
              imageUrl={generatedImage}
              onDownload={handleDownload}
              onCreateAnother={handleCreateAnother}
            />
          )}
        </div>
      </main>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </>
  );
}
