import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { LifeBuoy, Book, MessageCircle, Mail, HelpCircle, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  { q: 'How do I create my first portrait?', a: 'Simply upload a photo of your baby, choose a template you like, and click "Generate My Photo". Results appear in under 3 seconds!' },
  { q: 'What photo formats are supported?', a: 'We support JPG, PNG, and HEIC formats. Maximum file size is 10MB. For best results, use high-resolution photos.' },
  { q: 'Why is my photo not uploading?', a: 'Check that your file is under 10MB and in a supported format (JPG, PNG, HEIC). Clear your browser cache and try again.' },
  { q: 'How does billing work?', a: 'We use one-time payments. Buy a package of generations, use them anytime, and they never expire. No subscriptions or recurring charges.' },
  { q: 'Can I get a refund?', a: 'Yes! We offer a 30-day money-back guarantee. If you\'re not satisfied, contact us for a full refund.' },
  { q: 'Is my data secure?', a: 'Yes! All photos are encrypted end-to-end during upload and processing. We automatically delete photos after 24 hours.' }
];

export function SupportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="Support - BabyAura | Help Center & FAQ"
        description="Find answers to common questions about BabyAura. Learn about photo uploads, billing, privacy, and more. Get help from our support team."
        canonical="https://babyaura.com/support"
        keywords="BabyAura support, help center, FAQ, customer service, troubleshooting"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <LifeBuoy className="w-16 h-16 text-[#FF9AC1] mx-auto mb-6" />
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                Help & Support
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                Find answers to your questions and get help when you need it.
                We're here to ensure you have the best experience with BabyAura.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl mb-16">
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#2E2E2E]/40" />
                  <input
                    type="text"
                    placeholder="Search for help..."
                    className="w-full pl-14 pr-6 py-4 rounded-2xl border-2 border-[#FFD6E0] focus:border-[#FF9AC1] focus:outline-none text-lg"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
              {[
                { icon: Book, title: 'User Guide', desc: 'Step-by-step tutorials', link: '/guide' },
                { icon: HelpCircle, title: 'FAQ', desc: 'Answers to common questions', link: '#faq' },
                { icon: MessageCircle, title: 'Contact Us', desc: 'Get in touch with our team', link: '/contact' },
                { icon: Mail, title: 'Email Support', desc: 'support@babyaura.com', link: 'mailto:support@babyaura.com' }
              ].map((item, idx) => (
                <Link
                  key={idx}
                  to={item.link}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2E2E2E] mb-2 font-['Poppins']">{item.title}</h3>
                  <p className="text-sm text-[#2E2E2E]/70">{item.desc}</p>
                </Link>
              ))}
            </div>

            <div id="faq" className="mb-20">
              <h2 className="text-4xl font-bold text-[#2E2E2E] text-center mb-12 font-['Poppins']">
                Frequently Asked Questions
              </h2>
              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-[#2E2E2E] mb-3">{faq.q}</h3>
                    <p className="text-[#2E2E2E]/70 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-center shadow-xl">
              <MessageCircle className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4 font-['Poppins']">Still Need Help?</h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Can't find what you're looking for? Our support team is here to help. Send us a message and we'll respond within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-block bg-white text-[#FF9AC1] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  Contact Support
                </Link>
                <a
                  href="mailto:support@babyaura.com"
                  className="inline-block bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all duration-300"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
