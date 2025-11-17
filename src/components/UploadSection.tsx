import { useCallback, useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface UploadSectionProps {
  onImageSelect: (file: File, name: string) => void;
  imageName?: string;
  imagePreview?: string;
}

const ACCEPTED_FORMATS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function UploadSection({ onImageSelect, imageName, imagePreview }: UploadSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_FORMATS.includes(file.type)) {
      return 'Only JPG, PNG, and WebP formats are supported.';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 10MB.';
    }
    return null;
  };

  const handleFileSelect = useCallback((file: File) => {
    const error = validateFile(file);
    if (error) {
      alert(error);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const preview = reader.result as string;
      sessionStorage.setItem('babyaura_image_preview', preview);
      onImageSelect(file, file.name);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragRef.current?.classList.add('ring-2', 'ring-[#FF9AC1]', 'bg-[#FFE8F0]');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragRef.current?.classList.remove('ring-2', 'ring-[#FF9AC1]', 'bg-[#FFE8F0]');
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragRef.current?.classList.remove('ring-2', 'ring-[#FF9AC1]', 'bg-[#FFE8F0]');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleClearImage = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    sessionStorage.removeItem('babyaura_image_preview');
    onImageSelect(null as any, '');
  }, [onImageSelect]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">
          Upload your baby's photo ✨
        </h2>
        <p className="text-[#2E2E2E]/70">
          Choose a clear, well-lit photo for the best results
        </p>
      </div>

      {!imagePreview ? (
        <div
          ref={dragRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="border-2 border-dashed border-[#FFD6E0] rounded-3xl p-12 text-center bg-white/50 transition-all duration-300 cursor-pointer hover:border-[#FF9AC1] hover:bg-[#FFF9F9]"
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleInputChange}
            className="hidden"
            aria-label="Upload baby photo"
          />

          <div onClick={() => inputRef.current?.click()} className="space-y-4 cursor-pointer">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[#2E2E2E] mb-1">
                Drag and drop your photo here
              </p>
              <p className="text-sm text-[#2E2E2E]/60">
                or <span className="text-[#FF9AC1] font-semibold">click to browse</span>
              </p>
            </div>
            <p className="text-xs text-[#2E2E2E]/50">
              JPG, PNG, or WebP • Max 10MB
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full">
          <div className="relative w-full max-w-sm">
            <div className="relative rounded-3xl overflow-hidden shadow-lg bg-[#FFF9F9] border-2 border-[#FFD6E0]">
              <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover" />
              <button
                onClick={handleClearImage}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                aria-label="Remove image"
              >
                <X className="w-5 h-5 text-[#FF9AC1]" />
              </button>
            </div>
            <p className="text-center text-sm text-[#2E2E2E]/70 mt-4">{imageName}</p>
            <button
              onClick={() => inputRef.current?.click()}
              className="mt-4 w-full px-6 py-3 bg-[#FFD6E0] text-[#2E2E2E] font-semibold rounded-full hover:bg-[#FF9AC1] hover:text-white transition-all duration-300 hover:scale-105"
            >
              Choose Different Photo
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#FFE8F0] rounded-2xl p-4 border border-[#FFD6E0]">
        <p className="text-sm text-[#2E2E2E]/80">
          <span className="font-semibold">🔒 Privacy Notice:</span> Photos are private and deleted after processing unless you save them. Never shared with third parties.
        </p>
      </div>
    </div>
  );
}
