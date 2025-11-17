import { Upload, Palette, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload',
    description: 'Select your favorite baby photo from your device or camera roll.'
  },
  {
    icon: Palette,
    title: 'Choose Theme',
    description: 'Pick from our collection of beautiful backgrounds and styles.'
  },
  {
    icon: Download,
    title: 'Download',
    description: 'Get your studio-quality portrait ready to share or print.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Three Simple Steps to Beautiful Photos
          </h2>
          <p className="text-lg text-[#2E2E2E]/70">
            Professional results in under a minute
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 relative">
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFD6E0] to-transparent"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative text-center fade-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FFD6E0] to-[#A5C9FF] rounded-full mb-6 shadow-lg mx-auto hover:scale-110 transition-transform duration-300">
                  <Icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FF9AC1] text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
                  {step.title}
                </h3>
                <p className="text-[#2E2E2E]/70">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
