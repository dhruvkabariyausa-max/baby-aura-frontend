import { Heart } from 'lucide-react';

export function EmotionalPitch() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl text-center fade-up">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full mb-6">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
          Precious moments deserve professional memories.
        </h2>
        <p className="text-lg text-[#2E2E2E]/70 max-w-3xl mx-auto">
          No studio visits. No expensive photographers. Just beautiful, studio-quality baby portraits
          created from your everyday photos — ready to treasure and share in seconds.
        </p>
      </div>
    </section>
  );
}
