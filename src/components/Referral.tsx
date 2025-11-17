import { Gift } from 'lucide-react';

export function Referral() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FFD6E0] to-[#A5C9FF]">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl text-center fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full mb-6">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2E2E2E] mb-4 font-['Poppins']">
            Share BabyAura, Earn Rewards
          </h2>
          <p className="text-lg text-[#2E2E2E]/70 mb-8 max-w-2xl mx-auto">
            Love BabyAura? Join our referral program and earn credits for every friend or family member
            you refer. Help others create beautiful memories while earning free portraits.
          </p>
          <a
            href="https://app.example.com/referral"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#FF9AC1] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Join Referral Program
          </a>
        </div>
      </div>
    </section>
  );
}
