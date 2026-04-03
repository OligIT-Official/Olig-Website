import { motion } from 'framer-motion'
import SectionTag from '../components/SectionTag'
export default function CookiePolicy() {
  return (
    <main>
      <section className="relative pt-36 pb-12 px-6 border-b border-white/5">
        <div className="max-w-3xl mx-auto">
          <SectionTag>Legal</SectionTag>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
            className="font-heading font-black leading-none mt-4" style={{fontSize:'clamp(2.5rem,5vw,5rem)',letterSpacing:'-0.03em'}}>
            COOKIE <span className="text-[#E85D26]">POLICY</span>
          </motion.h1>
          <p className="text-gray-600 text-sm mt-3">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            ['What Are Cookies','Cookies are small text files stored on your device when you visit our website. They help us provide a better experience.'],
            ['Types of Cookies We Use','Essential cookies (required for the site to function), analytics cookies (to understand usage), and preference cookies (to remember your settings).'],
            ['How We Use Cookies','We use cookies to analyze site traffic, remember your preferences, and improve the overall user experience.'],
            ['Managing Cookies','You can control and/or delete cookies through your browser settings. Disabling cookies may affect site functionality.'],
            ['Third-Party Cookies','We may use Google Analytics which sets its own cookies. These are governed by Google\'s privacy policy.'],
            ['Contact','Questions about our cookie use? Email us at sample@gmail.com.'],
          ].map(([title, body]) => (
            <div key={title}>
              <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wide mb-3">{title}</h2>
              <p className="text-gray-500 leading-relaxed text-sm">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
