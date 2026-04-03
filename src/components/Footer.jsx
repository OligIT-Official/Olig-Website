import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      {/* Big background text */}
      <div className="absolute bottom-32 left-0 right-0 flex items-end overflow-hidden pointer-events-none select-none">
        <span
          className="font-heading font-black whitespace-nowrap leading-none"
          style={{
            fontSize: 'clamp(5rem, 15vw, 13rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(232,93,38,0.35)',
            letterSpacing: '-0.02em',
          }}
        >
          coding and deve
        </span>
      </div>

      {/* Large orange arc */}
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          border: '60px solid rgba(232,93,38,0.08)',
          transform: 'translateY(60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-6">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#E85D26] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="8" width="3" height="9" fill="white" rx="1"/>
                  <rect x="8.5" y="4" width="3" height="13" fill="white" rx="1"/>
                  <rect x="14" y="11" width="3" height="6" fill="white" rx="1"/>
                </svg>
              </div>
            </div>
            <p className="text-white font-medium text-sm leading-tight">Smart. Scalable.</p>
            <p className="text-[#E85D26] font-bold text-sm">Built for Growth.</p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} className="text-[#E85D26]" />
                </div>
                sample@Gmail.Com
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={14} className="text-[#E85D26]" />
                </div>
                0712345678
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-[#E85D26]" />
                </div>
                Kurunegala, Sri Lanka
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#E85D26] hover:text-[#E85D26] transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold tracking-[3px] uppercase text-gray-500 mb-5">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Portfolio', 'Careers', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold tracking-[3px] uppercase text-gray-500 mb-5">Services</h4>
            <ul className="space-y-3">
              {['Web Development', 'Mobile App', 'UI/UX Design', 'Desktop Apps', 'SEO Optimization', 'Branding'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold tracking-[3px] uppercase text-gray-500 mb-5">Legal</h4>
            <ul className="space-y-3">
              <li><Link to="/terms" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">Terms Of Service</Link></li>
              <li><Link to="/privacy" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">Privacy Policy</Link></li>
              <li><Link to="/cookie-policy" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">Cookie Policy</Link></li>
              <li><Link to="/legal" className="text-sm text-gray-400 hover:text-[#E85D26] transition-colors duration-300">Legal Information</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border border-white/10 rounded-2xl p-6 mb-8 relative overflow-hidden bg-[#111]/60 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[3px] uppercase text-gray-500 mb-1">Get Touch With Our News Letter</p>
              <p className="text-xs text-gray-600 uppercase tracking-wider">Get Updates On Our Latest Projects And Tech Insights.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="sample@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 md:w-64 bg-black/50 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-[#E85D26]/50 transition-colors"
              />
              <button className="px-6 py-3 bg-[#E85D26] text-white text-sm font-heading font-bold uppercase tracking-wider rounded-full hover:bg-[#C44B1A] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-xs text-gray-600">© 2025 Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-gray-600 hover:text-[#E85D26] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-gray-600 hover:text-[#E85D26] transition-colors">Terms Of Service</Link>
            <Link to="/cookie-policy" className="text-xs text-gray-600 hover:text-[#E85D26] transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollTop}
        className="fixed bottom-6 right-6 z-50 w-11 h-11 bg-[#E85D26] rounded-full flex items-center justify-center hover:bg-[#C44B1A] transition-colors shadow-lg"
      >
        <ArrowUp size={18} className="text-white" />
      </button>
    </footer>
  )
}
