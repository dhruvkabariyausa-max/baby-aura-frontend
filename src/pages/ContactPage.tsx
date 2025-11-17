import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { Mail, MessageSquare, Clock, Send, CheckCircle, MapPin } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="Contact Us - BabyAura | Get in Touch with Our Team"
        description="Have questions? Contact BabyAura's support team. Email us at hello@babyaura.com or use our contact form. We respond within 24 hours."
        canonical="https://babyaura.com/contact"
        keywords="contact BabyAura, customer support, help, email support"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                Get in Touch
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                Have questions or feedback? We'd love to hear from you.
                Send us a message and we'll respond within 24 hours.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">Email Us</h3>
                <p className="text-[#2E2E2E]/70 mb-3">For general inquiries</p>
                <a href="mailto:hello@babyaura.com" className="text-[#FF9AC1] hover:underline font-semibold">
                  hello@babyaura.com
                </a>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">Live Chat</h3>
                <p className="text-[#2E2E2E]/70 mb-3">Available 9 AM - 6 PM EST</p>
                <button className="text-[#FF9AC1] hover:underline font-semibold">Start Chat</button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-2 font-['Poppins']">Response Time</h3>
                <p className="text-[#2E2E2E]/70 mb-3">We typically respond within</p>
                <p className="text-[#FF9AC1] font-semibold">24 hours</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
                <h2 className="text-3xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">Send Us a Message</h2>

                {isSubmitted && (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <p className="text-green-800 font-medium">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#2E2E2E] mb-2">Your Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#FFD6E0] focus:border-[#FF9AC1] focus:outline-none transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#2E2E2E] mb-2">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#FFD6E0] focus:border-[#FF9AC1] focus:outline-none transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#2E2E2E] mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#FFD6E0] focus:border-[#FF9AC1] focus:outline-none transition-colors"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#2E2E2E] mb-2">Message *</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#FFD6E0] focus:border-[#FF9AC1] focus:outline-none transition-colors resize-none"
                      placeholder="Tell us what's on your mind..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div>
                <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-white mb-8">
                  <h2 className="text-3xl font-bold mb-6 font-['Poppins']">We're Here to Help</h2>
                  <p className="text-white/90 mb-6 leading-relaxed">
                    Whether you have a question about features, pricing, need technical support,
                    or anything else, our team is ready to answer all your questions.
                  </p>
                  <div className="space-y-4">
                    {['Fast Response', 'Friendly Support', 'Expert Advice'].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold mb-1">{item}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-lg">
                  <MapPin className="w-10 h-10 text-[#FF9AC1] mb-4" />
                  <h3 className="text-2xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">Our Office</h3>
                  <p className="text-[#2E2E2E]/70 mb-2">123 Innovation Drive</p>
                  <p className="text-[#2E2E2E]/70 mb-2">San Francisco, CA 94102</p>
                  <p className="text-[#2E2E2E]/70 mb-4">United States</p>
                  <p className="text-sm text-[#2E2E2E]/60">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
