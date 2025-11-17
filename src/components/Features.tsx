import { Sparkles, Image, Lock, Printer, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Studio Quality',
    description: 'Professional-grade portraits powered by advanced AI that understands lighting, composition, and baby photography.'
  },
  {
    icon: Image,
    title: 'Custom Backgrounds',
    description: 'Choose from dozens of beautiful, professionally designed backgrounds perfect for any occasion.'
  },
  {
    icon: Lock,
    title: 'Safe & Private',
    description: 'Your photos are encrypted and automatically deleted after processing. We never store or share your images.'
  },
  {
    icon: Printer,
    title: 'Print-Ready',
    description: 'High-resolution output perfect for printing, framing, or sharing on social media.'
  },
  {
    icon: Zap,
    title: 'Fast AI Photos',
    description: 'Get your studio-style baby photos in seconds, not days. No appointments or waiting required.'
  },
  {
    icon: Shield,
    title: 'Secure Processing',
    description: 'Bank-level encryption ensures your precious memories are protected throughout the entire process.'
  }
];

export function Features() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FFF9F9] to-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Everything You Need for Perfect Baby Photos
          </h2>
          <p className="text-lg text-[#2E2E2E]/70 max-w-2xl mx-auto">
            Professional features designed with busy parents in mind
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 fade-up"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
                  {feature.title}
                </h3>
                <p className="text-[#2E2E2E]/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
