import { motion } from 'framer-motion'
import SectionTag from '../components/SectionTag'
export default function Legal() {
  return (
    <main>
      <section className="relative pt-36 pb-12 px-6 border-b border-white/5">
        <div className="max-w-3xl mx-auto">
          <SectionTag>Legal</SectionTag>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
            className="font-heading font-black leading-none mt-4" style={{fontSize:'clamp(2.5rem,5vw,5rem)',letterSpacing:'-0.03em'}}>
            LEGAL <span className="text-[#E85D26]">INFORMATION</span>
          </motion.h1>
          <p className="text-gray-600 text-sm mt-3">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            ['Company Information','Agency (Pvt) Ltd. is a registered company in Sri Lanka. Registration No: XXXXXXXX. Registered address: Kurunegala, Sri Lanka.'],
            ['Disclaimer','The information on this website is provided for general information purposes only. We make no warranties about the completeness or accuracy of this information.'],
            ['Copyright','All content on this website including text, graphics, logos and images is the property of Agency and is protected by Sri Lankan and international copyright laws.'],
            ['Trademarks','All trademarks, service marks and trade names referenced on this website are the property of their respective owners.'],
            ['Links to Other Websites','Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites.'],
            ['Dispute Resolution','Any disputes arising from use of our services shall be resolved through arbitration in Sri Lanka under Sri Lankan law.'],
            ['Contact','For legal inquiries, contact our legal team at sample@gmail.com.'],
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
