import { Sparkles, Shield, Clock } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FFD6E0] via-[#FFF9F9] to-[#A5C9FF] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMikiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-40"></div>

      <div className="container relative mx-auto px-6 lg:px-12 max-w-5xl">
        <div className="text-center fade-up">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
            Create Your First Studio Photo Today
          </h2>
          <p className="text-xl text-[#2E2E2E]/80 mb-12 max-w-3xl mx-auto">
            Join thousands of parents creating beautiful, professional baby portraits in seconds
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://app.example.com"
              className="inline-flex items-center justify-center px-10 py-5 bg-[#FF9AC1] text-white text-lg font-semibold rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Try BabyAura Now
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="flex flex-col items-center gap-2 text-center">
              <Shield className="w-8 h-8 text-[#FF9AC1]" />
              <p className="text-sm text-[#2E2E2E]/70">
                <strong className="text-[#2E2E2E]">100% Private</strong><br />
                Your photos are secure
              </p>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Clock className="w-8 h-8 text-[#FF9AC1]" />
              <p className="text-sm text-[#2E2E2E]/70">
                <strong className="text-[#2E2E2E]">2.5 Second</strong><br />
                Average processing time
              </p>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Sparkles className="w-8 h-8 text-[#FF9AC1]" />
              <p className="text-sm text-[#2E2E2E]/70">
                <strong className="text-[#2E2E2E]">Studio Quality</strong><br />
                Print-ready portraits
              </p>
            </div>
          </div>

          <p className="text-sm text-[#2E2E2E]/60">
            No credit card required to start. Photos are private and deleted after processing.
          </p>
        </div>
      </div>
    </section>
  );
}
