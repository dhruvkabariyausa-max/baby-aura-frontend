import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { BookOpen, Camera, Lightbulb, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function GuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="Guide - BabyAura | How to Create Perfect Baby Portraits"
        description="Learn how to use BabyAura with our step-by-step guide. Get tips for taking the perfect photo, choosing templates, and creating stunning baby portraits."
        canonical="https://babyaura.com/guide"
        keywords="how to use BabyAura, baby photo guide, portrait tutorial, AI photo tips"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <BookOpen className="w-16 h-16 text-[#FF9AC1] mx-auto mb-6" />
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                How to Use BabyAura
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                Your complete guide to creating stunning baby portraits with AI.
                Follow these simple steps for the best results.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-20">
              <h2 className="text-4xl font-bold text-[#2E2E2E] text-center mb-12 font-['Poppins']">
                Quick Start Guide
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { step: 1, title: 'Upload Your Photo', desc: 'Click "Upload Photo" and select a clear, well-lit photo of your baby. JPEG or PNG formats work best.' },
                  { step: 2, title: 'Choose a Template', desc: 'Browse through our curated templates. Pick one that matches your style or the occasion you\'re celebrating.' },
                  { step: 3, title: 'Customize (Optional)', desc: 'Add a custom prompt to fine-tune the style. For example: "add soft pink tones" or "vintage film look".' },
                  { step: 4, title: 'Generate', desc: 'Click "Generate My Photo" and watch the magic happen! Results appear in under 3 seconds.' }
                ].map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
                        {step.title}
                      </h3>
                      <p className="text-[#2E2E2E]/70 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-6">
                  <Camera className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                  Photo Tips
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Use natural lighting when possible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Ensure baby's face is clearly visible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Take photos at eye level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Use your phone's highest resolution</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-6">
                  <Lightbulb className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                  Best Practices
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Simple backgrounds work best</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Photos of alert, happy babies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Try multiple angles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF9AC1] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Avoid using filters</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-6">
                  <AlertCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                  Avoid These
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Blurry or out-of-focus photos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Very dark lighting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Multiple faces in frame</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#2E2E2E]/70">Extreme angles or expressions</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-center shadow-xl">
              <h2 className="text-4xl font-bold text-white mb-4 font-['Poppins']">
                Ready to Get Started?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Now that you know the tips and tricks, create your first beautiful portrait!
              </p>
              <Link
                to="/app"
                className="inline-block bg-white text-[#FF9AC1] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Start Creating Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
