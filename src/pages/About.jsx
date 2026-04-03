import { motion } from 'framer-motion'
import { CheckCircle2, DollarSign, FastForward, Lightbulb, Headset } from 'lucide-react'
import useReveal from '../components/useReveal'
import CtaSection from '../components/CtaSection'

// Added short descriptions to make the cards look premium and complete
const reasons = [
  { 
    icon: DollarSign, 
    title: 'Transparent costs', 
    desc: 'No hidden fees or surprises. We provide clear, upfront pricing that fits your budget.' 
  },
  { 
    icon: CheckCircle2, 
    title: 'High Quality', 
    desc: 'We follow industry best practices to deliver robust, secure, and scalable solutions.' 
  }, 
  { 
    icon: FastForward, 
    title: 'Fast delivery', 
    desc: 'Agile development processes ensure your product goes to market quickly and efficiently.' 
  },
  { 
    icon: Lightbulb, 
    title: 'Business Focused', 
    desc: 'We do not just write code; we build solutions that actually solve your bottlenecks.' 
  },
  { 
    icon: Headset, 
    title: 'Ongoing support', 
    desc: 'Our relationship does not end at launch. We provide reliable post-launch maintenance.' 
  },
]

export default function About() {
  const revealRef = useReveal()

  return (
    <main ref={revealRef} className="w-full overflow-hidden font-sans bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-40 pb-32 overflow-hidden text-center bg-[#18181b]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-black leading-none uppercase"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', letterSpacing: '0.02em' }}
          >
            <span className="text-white">About</span> <span className="text-[#E85D26]">Olig IT</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[#8c8c8c] mt-8 md:mt-12 text-lg md:text-2xl max-w-4xl mx-auto leading-relaxed font-light"
          >
            “Olig IT is a software solutions startup focused on building custom web applications and scalable digital products for modern businesses.”
          </motion.p>
        </div>
      </section>

      {/* 2. MISSION & VISION SECTION */}
      <section className="px-6 py-24 text-black bg-white">
        <div className="flex flex-col max-w-6xl gap-24 mx-auto">
          <div className="flex flex-col items-center gap-12 md:flex-row md:gap-20">
            <div className="flex-1 text-center reveal md:text-left">
              <h2 className="font-black text-5xl md:text-6xl text-[#E85D26] uppercase mb-6">Our Mission</h2>
              <p className="text-xl font-medium leading-relaxed text-gray-600 md:text-3xl">
                “To simplify clinic management through smart, easy-to-use digital solutions.”
              </p>
            </div>
            <div className="flex-1 w-full reveal">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Our Mission" className="w-full object-cover rounded-[2.5rem] shadow-xl aspect-video md:aspect-[4/3]" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-12 md:flex-row-reverse md:gap-20">
            <div className="flex-1 text-center reveal md:text-right">
              <h2 className="font-black text-5xl md:text-6xl text-[#E85D26] uppercase mb-6">Our Vision</h2>
              <p className="text-xl font-medium leading-relaxed text-gray-600 md:text-3xl">
                “To simplify clinic management through smart, easy-to-use digital solutions.”
              </p>
            </div>
            <div className="flex-1 w-full reveal">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop" alt="Our Vision" className="w-full object-cover rounded-[2.5rem] shadow-xl aspect-video md:aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR STORY SECTION */}
      <section className="relative bg-[#18181b] py-24 md:py-40 overflow-hidden flex items-center justify-center">
        
        {/* Animated Background (Running Text Marquee) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-5">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {[...Array(4)].map((_, i) => (
              <span key={i} className="text-[10rem] md:text-[15rem] font-black text-white uppercase pr-16 leading-none">
                OUR STORY • OLIG IT •
              </span>
            ))}
          </motion.div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-6xl px-6 mx-auto">
          <div className="bg-[#222225]/80 backdrop-blur-lg border border-white/5 p-8 md:p-16 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center gap-12 md:gap-20 reveal">
            
            <div className="flex-shrink-0 text-center md:text-left">
              <h2 className="font-black text-[#E85D26] text-6xl md:text-7xl uppercase leading-none">
                Our<br className="hidden md:block"/> Story
              </h2>
              <div className="w-20 h-2 bg-[#E85D26] rounded-full mt-6 mx-auto md:mx-0"></div>
            </div>

            <div className="flex-1">
              <p className="text-xl md:text-2xl text-[#d1d1d1] leading-[1.8] font-light">
                Olig IT was founded by two software developers in <span className="font-bold text-white">2025</span> with a vision to 
                solve real-world business problems using technology. 
                <br className="hidden md:block" /><br className="hidden md:block" />
                We started by building 
                custom web applications and quickly realized the need for <span className="font-medium text-[#E85D26]">simple, scalable 
                digital systems</span>.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OLIG IT SECTION (UPDATED) */}
      <section className="px-6 py-24 bg-[#f8f9fa]">
        <div className="mx-auto max-w-7xl">
          
          {/* Section Header */}
          <div className="mb-20 text-center reveal">
            <h2 className="font-black text-5xl md:text-7xl text-[#18181b] uppercase leading-none">
              Why Choose<br/><span className="text-[#E85D26]">Olig IT</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="flex flex-wrap justify-center gap-6">
            {reasons.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -10 }}
                  className="group w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(232,93,38,0.12)] transition-all duration-300 border border-gray-100 reveal flex flex-col"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  {/* Icon Container with Hover Color Change */}
                  <div className="w-16 h-16 rounded-2xl bg-[#E85D26]/10 flex items-center justify-center mb-6 group-hover:bg-[#E85D26] transition-colors duration-300">
                    <Icon className="w-8 h-8 text-[#E85D26] group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  {/* Text Content */}
                  <h3 className="mb-3 text-2xl font-black text-black">
                    {item.title}
                  </h3>
                  <p className="font-medium leading-relaxed text-gray-500">
                    {item.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 5. CTA SECTION */}
      <CtaSection />

    </main>
  )
}