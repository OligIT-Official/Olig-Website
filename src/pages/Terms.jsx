import { motion } from 'framer-motion'
import SectionTag from '../components/SectionTag'
export default function Terms() {
  return (
    <main>
      <section className="relative pt-36 pb-12 px-6 border-b border-white/5">
        <div className="max-w-3xl mx-auto">
          <SectionTag>Legal</SectionTag>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
            className="font-heading font-black leading-none mt-4" style={{fontSize:'clamp(2.5rem,5vw,5rem)',letterSpacing:'-0.03em'}}>
            TERMS OF <span className="text-[#E85D26]">SERVICE</span>
          </motion.h1>
          <p className="text-gray-600 text-sm mt-3">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {[
            ['Acceptance of Terms','By accessing our website or using our services, you agree to be bound by these Terms of Service.'],
            ['Services','We provide digital agency services including web development, UI/UX design, mobile app development and digital marketing.'],
            ['Payment Terms','Payment terms are specified in individual project contracts. Late payments may incur additional fees.'],
            ['Intellectual Property','Upon full payment, clients receive ownership of custom deliverables. We retain the right to display work in our portfolio.'],
            ['Confidentiality','We treat all client information as confidential and do not share it with third parties without consent.'],
            ['Limitation of Liability','Our liability is limited to the total fees paid for the specific service in question.'],
            ['Termination','Either party may terminate a project with 14 days written notice. Completed work will be invoiced accordingly.'],
            ['Governing Law','These terms are governed by the laws of Sri Lanka.'],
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
