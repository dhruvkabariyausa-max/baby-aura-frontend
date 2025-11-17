import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { Zap, Shield, Clock, Sparkles, Download, Share2, Palette, Heart } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Processing',
    description: 'Generate studio-quality portraits in under 3 seconds. Our AI technology processes images instantly, so you don\'t have to wait.',
    benefits: ['Sub-3 second processing', 'Real-time preview', 'Batch processing support']
  },
  {
    icon: Shield,
    title: 'Privacy & Security First',
    description: 'Your photos are encrypted end-to-end and automatically deleted after 24 hours. We never train our AI on your images.',
    benefits: ['End-to-end encryption', 'Auto-delete after 24h', 'GDPR compliant']
  },
  {
    icon: Sparkles,
    title: 'Professional Quality',
    description: 'Our AI has been trained on thousands of professional studio portraits to deliver consistent, print-ready results every time.',
    benefits: ['4K resolution output', 'Print-ready quality', 'Professional lighting']
  },
  {
    icon: Palette,
    title: 'Multiple Templates',
    description: 'Choose from dozens of carefully designed templates including seasonal themes, artistic styles, and classic portraits.',
    benefits: ['50+ templates', 'Seasonal updates', 'Custom backgrounds']
  },
  {
    icon: Clock,
    title: 'No Learning Curve',
    description: 'Upload a photo, pick a style, and get results. No complex editing tools or technical knowledge required.',
    benefits: ['3-step process', 'Intuitive interface', 'Mobile-friendly']
  },
  {
    icon: Download,
    title: 'High-Resolution Downloads',
    description: 'Download your portraits in full 4K resolution, perfect for printing, framing, or sharing on social media.',
    benefits: ['4K downloads', 'Multiple formats', 'Print optimization']
  },
  {
    icon: Share2,
    title: 'Easy Sharing',
    description: 'Share your beautiful portraits directly to social media or send them to family and friends with one click.',
    benefits: ['Social media ready', 'Direct sharing', 'Link generation']
  },
  {
    icon: Heart,
    title: 'Family-Friendly',
    description: 'Designed specifically for parents and families. Create beautiful memories that last a lifetime.',
    benefits: ['Safe for all ages', 'Family accounts', 'Multiple profiles']
  }
];

const comparisons = [
  {
    category: 'Professional Photo Studio',
    traditional: '$200-500 per session',
    babyaura: 'Starting at $9',
    time: '2-3 weeks turnaround',
    ourTime: 'Instant results'
  },
  {
    category: 'DIY Photography',
    traditional: 'Equipment $1000+',
    babyaura: 'No equipment needed',
    time: 'Hours of editing',
    ourTime: '3 seconds processing'
  },
  {
    category: 'Other AI Services',
    traditional: 'Limited templates',
    babyaura: '50+ templates',
    time: '5-10 minutes',
    ourTime: 'Under 3 seconds'
  }
];

export function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="Features - BabyAura | Professional Baby Portrait AI Technology"
        description="Discover BabyAura's powerful features: lightning-fast processing, professional quality, privacy-first security, and 50+ beautiful templates. Create stunning baby portraits in seconds."
        canonical="https://babyaura.com/features"
        keywords="AI baby portraits, photo features, instant processing, professional photography, baby photo editor"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                Everything You Need for Perfect Baby Portraits
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                Professional-grade AI technology designed specifically for creating stunning baby portraits.
                No photography experience required.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
                    {feature.title}
                  </h3>
                  <p className="text-[#2E2E2E]/70 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, bidx) => (
                      <li key={bidx} className="flex items-center text-sm text-[#2E2E2E]/60">
                        <div className="w-1.5 h-1.5 bg-[#FF9AC1] rounded-full mr-3" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-20">
              <h2 className="text-4xl font-bold text-[#2E2E2E] text-center mb-12 font-['Poppins']">
                How BabyAura Compares
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#FFD6E0]">
                      <th className="text-left py-4 px-4 text-[#2E2E2E] font-semibold">Option</th>
                      <th className="text-left py-4 px-4 text-[#2E2E2E] font-semibold">Traditional Cost</th>
                      <th className="text-left py-4 px-4 text-[#FF9AC1] font-semibold">BabyAura</th>
                      <th className="text-left py-4 px-4 text-[#2E2E2E] font-semibold">Turnaround</th>
                      <th className="text-left py-4 px-4 text-[#FF9AC1] font-semibold">Our Speed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((comp, idx) => (
                      <tr key={idx} className="border-b border-[#FFD6E0]/30">
                        <td className="py-4 px-4 font-semibold text-[#2E2E2E]">{comp.category}</td>
                        <td className="py-4 px-4 text-[#2E2E2E]/60">{comp.traditional}</td>
                        <td className="py-4 px-4 text-[#FF9AC1] font-semibold">{comp.babyaura}</td>
                        <td className="py-4 px-4 text-[#2E2E2E]/60">{comp.time}</td>
                        <td className="py-4 px-4 text-[#FF9AC1] font-semibold">{comp.ourTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-center shadow-xl">
              <h2 className="text-4xl font-bold text-white mb-4 font-['Poppins']">
                Ready to Create Beautiful Portraits?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of happy parents who trust BabyAura for their family memories.
              </p>
              <a
                href="/app"
                className="inline-block bg-white text-[#FF9AC1] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Start Creating Now
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
