import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { Heart, Users, Target, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="About Us - BabyAura | Our Mission & Story"
        description="Learn about BabyAura's mission to help families capture precious moments. Founded by parents, built with AI, designed for creating lasting memories."
        canonical="https://babyaura.com/about"
        keywords="about BabyAura, company story, our mission, team, AI baby portraits"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">
                About BabyAura
              </h1>
              <p className="text-xl text-[#2E2E2E]/70 max-w-3xl mx-auto">
                We're on a mission to help every family capture and cherish their most precious moments
                with beautiful, professional-quality portraits.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-20">
              <div>
                <img
                  src="https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Happy family with children"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
                  loading="eager"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-4xl font-bold text-[#2E2E2E] mb-6 font-['Poppins']">Our Story</h2>
                <div className="space-y-4 text-[#2E2E2E]/80 leading-relaxed">
                  <p>
                    BabyAura was born from a simple frustration: professional baby photography was expensive,
                    time-consuming, and often stressful for both parents and babies.
                  </p>
                  <p>
                    Our founder spent hundreds of dollars on photo shoots, only to get a few usable shots
                    after hours of trying to keep her toddler happy. She thought, "There has to be a better way."
                  </p>
                  <p>
                    Combining her background in AI engineering with her passion for family memories, our team
                    created BabyAura. Our goal: Make professional-quality baby portraits accessible
                    to every family, anywhere in the world.
                  </p>
                  <p>
                    Today, we've helped over 10,000 families create beautiful portraits of their little ones,
                    and we're just getting started.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFD6E0] to-[#FFF9F9] rounded-3xl p-8 lg:p-12 mb-20">
              <div className="text-center mb-12">
                <Target className="w-16 h-16 text-[#FF9AC1] mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">Our Mission</h2>
                <p className="text-xl text-[#2E2E2E]/80 max-w-3xl mx-auto">
                  To empower every family to create beautiful, lasting memories without the hassle and expense
                  of traditional photography, while maintaining the highest standards of quality and privacy.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Heart, title: 'Family First', desc: 'We build products for families, by families.' },
                  { icon: Award, title: 'Quality Matters', desc: 'Professional-quality results you\'ll be proud to share.' },
                  { icon: Users, title: 'Customer Focused', desc: 'Your feedback shapes our product.' },
                  { icon: Target, title: 'Privacy & Trust', desc: 'We never compromise on security or privacy.' }
                ].map((value, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-2xl flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[#2E2E2E] mb-2 font-['Poppins']">{value.title}</h3>
                    <p className="text-sm text-[#2E2E2E]/70 leading-relaxed">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {[
                { num: '10,000+', label: 'Happy Families' },
                { num: '100,000+', label: 'Portraits Created' },
                { num: '4.9/5', label: 'Average Rating' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 text-center text-white shadow-xl">
                  <div className="text-5xl font-bold mb-2 font-['Poppins']">{stat.num}</div>
                  <p className="text-white/90 text-lg">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 text-center shadow-xl">
              <h2 className="text-4xl font-bold text-white mb-4 font-['Poppins']">Join Our Family</h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Be part of our growing community of families creating beautiful memories together.
              </p>
              <Link
                to="/app"
                className="inline-block bg-white text-[#FF9AC1] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Start Creating Today
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
