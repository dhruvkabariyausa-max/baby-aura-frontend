import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '$9',
    period: '5 portraits',
    features: [
      '5 AI baby portraits',
      'All background themes',
      'High-resolution downloads',
      'Private & secure'
    ]
  },
  {
    name: 'Family',
    price: '$19',
    period: '20 portraits',
    popular: true,
    features: [
      '20 AI baby portraits',
      'All background themes',
      'High-resolution downloads',
      'Priority processing',
      'Print-ready quality',
      'Email support'
    ]
  },
  {
    name: 'Professional',
    price: '$39',
    period: '50 portraits',
    features: [
      '50 AI baby portraits',
      'All background themes',
      'Ultra high-resolution',
      'Instant processing',
      'Commercial license',
      'Priority support'
    ]
  }
];

export function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16 fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-[#2E2E2E]/70">
            Choose the perfect plan for your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 fade-up ${
                tier.popular ? 'ring-4 ring-[#FF9AC1] scale-105' : ''
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white font-semibold rounded-full text-sm shadow-lg">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">
                  {tier.name}
                </h3>
                <div className="mb-2">
                  <span className="text-5xl font-bold text-[#2E2E2E]">{tier.price}</span>
                </div>
                <p className="text-[#2E2E2E]/60">{tier.period}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-[#FFD6E0] rounded-full flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-[#FF9AC1]" />
                    </div>
                    <span className="text-[#2E2E2E]/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://app.example.com"
                className={`block w-full text-center px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  tier.popular
                    ? 'bg-[#FF9AC1] text-white shadow-lg hover:shadow-xl'
                    : 'bg-[#FFD6E0] text-[#2E2E2E] hover:bg-[#FF9AC1] hover:text-white'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        <div className="text-center fade-up">
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 text-[#FF9AC1] font-semibold hover:underline"
          >
            View full pricing details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
