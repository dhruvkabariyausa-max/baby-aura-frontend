import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEOHead } from '../components/SEOHead';
import { useAuth } from '../contexts/AuthContext';
import { Crown, Zap, TrendingUp, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  { id: 'starter', name: 'Starter', price: 9, total: 5, color: 'from-blue-500 to-blue-600' },
  { id: 'family', name: 'Family', price: 19, total: 20, color: 'from-pink-500 to-rose-500' },
  { id: 'professional', name: 'Professional', price: 39, total: 50, color: 'from-purple-500 to-indigo-600' }
];

export function ProfilePage() {
  const { user } = useAuth();
  const [currentPlan] = useState('family');
  const [used] = useState(12);

  const activePlan = plans.find(p => p.id === currentPlan) || plans[0];
  const remaining = activePlan.total - used;
  const progress = (used / activePlan.total) * 100;
  const canUpgrade = currentPlan !== 'professional';
  const nextPlan = plans[plans.findIndex(p => p.id === currentPlan) + 1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] via-white to-[#FFF9F9]">
      <SEOHead
        title="My Profile - BabyAura"
        description="Manage your BabyAura account, view your plan details, and track your portrait generation usage."
        canonical="https://babyaura.com/profile"
      />
      <Header />

      <main style={{ paddingTop: '80px' }}>
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
                My Profile
              </h1>
              <p className="text-lg text-[#2E2E2E]/70">
                Manage your account and track your usage
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full mx-auto mb-6 text-white text-3xl font-bold">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <h2 className="text-2xl font-bold text-[#2E2E2E] text-center mb-2 font-['Poppins']">
                  {user?.name || 'User'}
                </h2>
                <p className="text-[#2E2E2E]/60 text-center text-sm mb-6">{user?.email}</p>
                <div className="pt-6 border-t border-[#FFD6E0]">
                  <p className="text-sm text-[#2E2E2E]/60 mb-1">Member since</p>
                  <p className="font-semibold text-[#2E2E2E]">January 2025</p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-[#2E2E2E] font-['Poppins']">
                        Current Plan
                      </h2>
                      {currentPlan === 'family' && (
                        <span className="bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white px-3 py-1 rounded-full text-xs font-semibold">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <p className="text-[#2E2E2E]/60">
                      You're on the <span className="font-semibold text-[#2E2E2E]">{activePlan.name}</span> plan
                    </p>
                  </div>
                  <Crown className="w-8 h-8 text-[#FF9AC1]" />
                </div>

                <div className="bg-gradient-to-br from-[#FFF9F9] to-white rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-[#2E2E2E]/60 mb-1">Portraits Used</p>
                      <p className="text-3xl font-bold text-[#2E2E2E] font-['Poppins']">
                        {used} / {activePlan.total}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#2E2E2E]/60 mb-1">Remaining</p>
                      <p className="text-3xl font-bold text-[#FF9AC1] font-['Poppins']">
                        {remaining}
                      </p>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="w-full h-4 bg-white rounded-full overflow-hidden shadow-inner">
                      <div
                        className={`h-full bg-gradient-to-r ${activePlan.color} transition-all duration-500 rounded-full`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#2E2E2E]/60 mt-2 text-center">
                      {progress.toFixed(0)}% used
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-[#2E2E2E]/60">Processing Speed</p>
                        <p className="font-bold text-[#2E2E2E]">
                          {currentPlan === 'starter' ? 'Standard' : currentPlan === 'family' ? 'Priority' : 'Instant'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-4 border border-green-100">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-[#2E2E2E]/60">Support Level</p>
                        <p className="font-bold text-[#2E2E2E]">
                          {currentPlan === 'professional' ? 'Priority' : 'Email'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {canUpgrade && nextPlan && (
              <div className="bg-gradient-to-br from-[#FF9AC1] to-[#FFD6E0] rounded-3xl p-8 lg:p-12 shadow-xl mb-12">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-white">
                      <h3 className="text-2xl font-bold mb-2 font-['Poppins']">
                        Upgrade to {nextPlan.name}
                      </h3>
                      <p className="text-white/90 mb-3">
                        Get {nextPlan.total} portraits and unlock premium features
                      </p>
                      <ul className="space-y-1 text-sm text-white/80">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          {nextPlan.total - activePlan.total} more portraits
                        </li>
                        {nextPlan.id === 'professional' && (
                          <>
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4" />
                              Instant processing
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4" />
                              Commercial license
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                  <div className="text-center lg:text-right">
                    <div className="mb-4">
                      <p className="text-white/80 text-sm mb-1">Upgrade for only</p>
                      <p className="text-4xl font-bold text-white font-['Poppins']">
                        ${nextPlan.price}
                      </p>
                    </div>
                    <Link
                      to="/pricing"
                      className="inline-flex items-center gap-2 bg-white text-[#FF9AC1] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                      Upgrade Now
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {[
                    { date: 'Today', action: 'Generated 3 portraits', time: '2 hours ago' },
                    { date: 'Yesterday', action: 'Generated 2 portraits', time: '1 day ago' },
                    { date: 'Jan 10', action: 'Generated 4 portraits', time: '3 days ago' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-3 border-b border-[#FFD6E0]/30 last:border-0">
                      <div>
                        <p className="font-semibold text-[#2E2E2E] text-sm">{item.action}</p>
                        <p className="text-xs text-[#2E2E2E]/60">{item.date}</p>
                      </div>
                      <p className="text-xs text-[#2E2E2E]/60">{item.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Link
                    to="/app"
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-[#FF9AC1]/10 to-[#FFD6E0]/10 rounded-xl hover:shadow-md transition-all"
                  >
                    <span className="font-semibold text-[#2E2E2E]">Create New Portrait</span>
                    <ArrowRight className="w-5 h-5 text-[#FF9AC1]" />
                  </Link>
                  <Link
                    to="/pricing"
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl hover:shadow-md transition-all"
                  >
                    <span className="font-semibold text-[#2E2E2E]">View All Plans</span>
                    <ArrowRight className="w-5 h-5 text-blue-500" />
                  </Link>
                  <Link
                    to="/support"
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl hover:shadow-md transition-all"
                  >
                    <span className="font-semibold text-[#2E2E2E]">Get Support</span>
                    <ArrowRight className="w-5 h-5 text-green-500" />
                  </Link>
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
