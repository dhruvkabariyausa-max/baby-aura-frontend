import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2E2E2E] text-white py-12">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 font-['Poppins'] text-[#FFD6E0]">
              BabyAura
            </h3>
            <p className="text-white/70 mb-4">
              Create stunning AI baby portraits in seconds. Professional studio quality without the studio visit.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 font-['Poppins']">Product</h4>
            <ul className="space-y-2">
              <li>
                <a href="/features" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/pricing" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/guide" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Photo Guide
                </a>
              </li>
              <li>
                <a href="https://app.example.com/referral" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Referral Program
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 font-['Poppins']">Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/blog" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/contact" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/support" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 font-['Poppins']">Legal</h4>
            <ul className="space-y-2 mb-6">
              <li>
                <a href="/privacy" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-white/70 hover:text-[#FFD6E0] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FFD6E0] hover:text-[#2E2E2E] transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FFD6E0] hover:text-[#2E2E2E] transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FFD6E0] hover:text-[#2E2E2E] transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@babyaura.com"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FFD6E0] hover:text-[#2E2E2E] transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} BabyAura. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
