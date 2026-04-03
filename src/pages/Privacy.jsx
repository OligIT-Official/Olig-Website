import { motion } from 'framer-motion'
import SectionTag from '../components/SectionTag'
export default function Privacy() {
  return (
    <main>
      <section className="relative pt-36 pb-12 px-6 border-b border-white/5">
        <div className="max-w-3xl mx-auto">
          <SectionTag>Legal</SectionTag>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
            className="font-heading font-black leading-none mt-4" style={{fontSize:'clamp(3rem,6vw,6rem)',letterSpacing:'-0.03em'}}>
            PRIVACY <span className="text-[#E85D26]">POLICY</span>
          </motion.h1>
          <p className="text-gray-600 text-sm mt-3">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            ['Information We Collect','We collect information you provide directly, including name, email, and project details when you contact us or use our services.'],
            ['How We Use Your Information','We use collected information to provide and improve our services, communicate with you, and send relevant updates about projects.'],
            ['Data Storage','Your data is stored securely using Firebase (Google Cloud) infrastructure with industry-standard encryption.'],
            ['Cookies','We use cookies to enhance your experience. You can control cookie settings through your browser preferences.'],
            ['Third-Party Services','We may use third-party services like Google Analytics. These services have their own privacy policies.'],
            ['Your Rights','You have the right to access, correct, or delete your personal data. Contact us at sample@gmail.com to exercise these rights.'],
            ['Contact Us','For privacy-related questions, contact us at sample@gmail.com or 0712345678.'],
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
