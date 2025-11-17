import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { Check, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: '9',
    period: '5 portraits',
    description: 'Perfect for trying out BabyAura',
    features: [
      '5 AI baby portraits',
      'All background themes',
      'High-resolution downloads',
      'Private & secure',
      'Email support'
    ],
    popular: false,
    cta: 'Get Started'
  },
  {
    name: 'Family',
    price: '19',
    period: '20 portraits',
    description: 'Best value for families',
    features: [
      '20 AI baby portraits',
      'All background themes',
      'High-resolution downloads',
      'Priority processing',
      'Print-ready quality',
      'Email support'
    ],
    popular: true,
    cta: 'Get Family Plan'
  },
  {
    name: 'Professional',
    price: '39',
    period: '50 portraits',
    description: 'For professional photographers',
    features: [
      '50 AI baby portraits',
      'All background themes',
      'Ultra high-resolution',
      'Instant processing',
      'Commercial license',
      'Priority support'
    ],
    popular: false,
    cta: 'Get Professional'
  }
];

const faqs = [
  {
    question: 'How does the one-time payment work?',
    answer: 'Pay once, use forever. Your generations never expire. Buy more generations anytime at the same great price.'
  },
  {
    question: 'Can I use the photos commercially?',
    answer: 'Yes! All plans include a commercial license. Use the portraits for your business, marketing, or sell prints without restrictions.'
  },
  {
    question: 'What happens after I use all my generations?',
    answer: 'Simply purchase another package. Your previous generations remain accessible in your account history.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes! We offer a 30-day money-back guarantee. If you\'re not satisfied, we\'ll refund your purchase, no questions asked.'
  },
  {
    question: 'Is there a subscription?',
    answer: 'No subscriptions, no recurring charges. Pay once and your generations are yours to use whenever you need them.'
  },
  {
    question: 'Can I upgrade later?',
    answer: 'Absolutely! Upgrade anytime and pay only the difference. Your existing generations carry over.'
  }
];

export function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="Pricing - BabyAura | Affordable AI Baby Portrait Plans"
        description="Simple, transparent pricing. One-time payment, no subscriptions. Choose from Starter ($9), Family ($19), or Professional ($39). 30-day money-back guarantee."
        canonical="https://babyaura.com/pricing"
        keywords="baby portrait pricing, AI photo pricing, affordable baby photos, photo generation plans"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                Simple, Transparent Pricing
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                No subscriptions, no hidden fees. Pay once and create beautiful portraits forever.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {plans.map((plan, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-3xl p-8 ${
                    plan.popular
                      ? 'bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] text-white shadow-2xl scale-105'
                      : 'bg-white shadow-lg hover:shadow-xl'
                  } transition-all duration-300`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2E2E2E] text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className={`text-2xl font-bold mb-2 font-['Poppins'] ${plan.popular ? 'text-white' : 'text-[#2E2E2E]'}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm mb-6 ${plan.popular ? 'text-white/90' : 'text-[#2E2E2E]/60'}`}>
                      {plan.description}
                    </p>
                    <div className="mb-2">
                      <span className={`text-5xl font-bold font-['Poppins'] ${plan.popular ? 'text-white' : 'text-[#2E2E2E]'}`}>
                        ${plan.price}
                      </span>
                    </div>
                    <p className={`text-sm ${plan.popular ? 'text-white/80' : 'text-[#2E2E2E]/60'}`}>
                      {plan.period}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-white' : 'text-[#FF9AC1]'}`} />
                        <span className={`text-sm ${plan.popular ? 'text-white' : 'text-[#2E2E2E]/70'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                      plan.popular
                        ? 'bg-white text-[#FF9AC1] hover:shadow-2xl'
                        : 'bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white hover:shadow-xl'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>

            <div className="mb-20">
              <h2 className="text-4xl font-bold text-[#2E2E2E] text-center mb-12 font-['Poppins']">
                Frequently Asked Questions
              </h2>
              <div className="max-w-3xl mx-auto space-y-6">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-[#2E2E2E] mb-3 font-['Poppins']">
                      {faq.question}
                    </h3>
                    <p className="text-[#2E2E2E]/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-center shadow-xl">
              <Crown className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4 font-['Poppins']">
                30-Day Money-Back Guarantee
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Try BabyAura risk-free. If you're not completely satisfied within 30 days, we'll refund your purchase in full.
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
