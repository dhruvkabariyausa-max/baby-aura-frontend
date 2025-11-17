import { BookOpen } from 'lucide-react';

export function GuideSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <div className="bg-gradient-to-br from-[#FFD6E0] to-[#A5C9FF] rounded-3xl p-8 lg:p-12 shadow-xl text-center fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-6">
            <BookOpen className="w-8 h-8 text-[#FF9AC1]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-['Poppins']">
            Get the Best Results
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Learn expert tips for capturing the perfect baby photo that works great with AI enhancement.
            Simple lighting and composition tricks make all the difference.
          </p>
          <a
            href="/guide"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#2E2E2E] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            How to Take the Best Photo for AI
          </a>
        </div>
      </div>
    </section>
  );
}
