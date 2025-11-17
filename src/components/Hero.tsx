import { Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FFD6E0] via-[#FFF9F9] to-[#A5C9FF] pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMikiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-40"></div>

      <div className="container relative mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#FF9AC1]" />
              <span className="text-sm font-medium text-[#2E2E2E]">AI-Powered Baby Photos</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2E2E2E] leading-tight mb-6 font-['Poppins']">
              Turn Everyday Baby Photos Into Studio Photos — Instantly.
            </h1>

            <p className="text-lg sm:text-xl text-[#2E2E2E]/80 mb-8 max-w-2xl mx-auto lg:mx-0">
              Upload a photo, choose a background, and get stunning, studio-style baby portraits in seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <a
                href="https://app.example.com"
                className="cta-primary inline-flex items-center justify-center px-8 py-4 bg-[#FF9AC1] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Try It Now
              </a>
              <button
                onClick={() => document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' })}
                className="cta-secondary inline-flex items-center justify-center px-8 py-4 bg-white text-[#2E2E2E] font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                See Examples
              </button>
            </div>

            <p className="text-sm text-[#2E2E2E]/60 flex items-center gap-2 justify-center lg:justify-start">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
              </svg>
              Photos are private — deleted after processing unless you save them.
            </p>
          </div>

          <div className="relative fade-up-delay">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1257110/pexels-photo-1257110.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Beautiful AI-enhanced baby portrait showing studio-quality results"
                className="w-full h-auto"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-2xl shadow-xl p-4 hidden lg:block float-badge">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF9AC1] font-['Poppins']">2.5s</div>
                <div className="text-xs text-[#2E2E2E]/70 font-medium">Average Processing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
