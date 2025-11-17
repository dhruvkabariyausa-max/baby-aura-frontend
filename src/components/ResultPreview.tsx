import { Download, Share2, Sparkles } from 'lucide-react';

interface ResultPreviewProps {
  imageUrl: string;
  onDownload: () => void;
  onCreateAnother: () => void;
}

export function ResultPreview({ imageUrl, onDownload, onCreateAnother }: ResultPreviewProps) {
  return (
    <div className="text-center py-12 animate-fadeIn">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full mb-6">
        <Sparkles className="w-10 h-10 text-green-600" />
      </div>

      <h2 className="text-4xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
        Your Photo is Ready! ✨
      </h2>
      <p className="text-lg text-[#2E2E2E]/70 max-w-md mx-auto mb-8">
        Your beautiful AI-generated photo has been created
      </p>

      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border-4 border-[#FFD6E0]">
          <img
            src={imageUrl}
            alt="Generated portrait"
            className="w-full h-auto"
            loading="eager"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#FF9AC1]">
            AI Generated
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <button
          onClick={onDownload}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white text-lg font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Download className="w-5 h-5" />
          Download Photo
        </button>

        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'My BabyAura Photo',
                text: 'Check out my AI-generated baby photo!',
                url: window.location.href
              });
            }
          }}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-[#FFD6E0] text-[#2E2E2E] text-lg font-semibold rounded-full hover:border-[#FF9AC1] hover:bg-[#FFF9F9] transition-all duration-300 hover:scale-105"
        >
          <Share2 className="w-5 h-5" />
          Share
        </button>
      </div>

      <button
        onClick={onCreateAnother}
        className="text-[#FF9AC1] font-semibold hover:text-[#2E2E2E] transition-colors"
      >
        Create Another Photo →
      </button>

      <div className="mt-12 max-w-md mx-auto bg-gradient-to-br from-[#FFE8F0] to-[#E8F4FF] rounded-2xl p-6 border border-[#FFD6E0]">
        <p className="text-sm text-[#2E2E2E]/80">
          <span className="font-semibold">💝 Love your photo?</span> Share it with friends and family! Every share helps us create better AI photos for everyone.
        </p>
      </div>
    </div>
  );
}
