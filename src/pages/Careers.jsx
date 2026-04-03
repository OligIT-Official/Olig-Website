import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, MapPin, Clock, Briefcase, Zap, Heart, Coffee, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionTag from '../components/SectionTag'
import useReveal from '../components/useReveal'

// ── Config ─────────────────────────────────────────────────
const FONTS = {
  saira: "'Saira Extra Condensed', sans-serif",
  league: "'League Spartan', sans-serif",
}
const BRAND_ORANGE = '#F05A28'

const jobs = [
  { title: 'Senior React Developer', dept: 'Engineering', type: 'Full-time', location: 'Remote', desc: 'Build high-performance web apps using React, Next.js and TypeScript.' },
  { title: 'UI/UX Designer', dept: 'Design', type: 'Full-time', location: 'Hybrid – Colombo', desc: 'Craft beautiful, user-centered interfaces and design systems.' },
  { title: 'Flutter Developer', dept: 'Mobile', type: 'Full-time', location: 'Remote', desc: 'Develop cross-platform mobile apps with Flutter and Dart.' },
  { title: 'SEO Specialist', dept: 'Marketing', type: 'Part-time', location: 'Remote', desc: 'Drive organic growth through technical SEO and content strategy.' },
  { title: 'Project Manager', dept: 'Operations', type: 'Full-time', location: 'Colombo', desc: 'Coordinate projects, manage timelines and be the client liaison.' },
]

const perks = [
  { icon: Globe, title: 'Work Anywhere', desc: '100% remote-friendly culture with flexible working hours.' },
  { icon: Heart, title: 'Health & Wellness', desc: 'Premium health insurance and mental wellness allowances.' },
  { icon: Zap, title: 'Fast Growth', desc: 'Bi-annual performance reviews and clear paths to promotion.' },
  { icon: Coffee, title: 'Team Retreats', desc: 'Annual company retreats, team dinners, and casual meetups.' },
]

// ── Animation Variants ─────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
}

export default function Careers() {
  const revealRef = useReveal()

  return (
    <main ref={revealRef} className="bg-[#111] overflow-hidden text-white font-sans selection:bg-[#F05A28] selection:text-white" style={{ fontFamily: FONTS.league }}>
      
      {/* ── 1. HERO SECTION ── */}
      <section className="relative px-6 pb-24 overflow-hidden pt-36">
        {/* Background Grid & Glow */}
        <div className="absolute inset-0 pointer-events-none opacity-20" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2 }}
          className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full blur-[150px] pointer-events-none opacity-20"
          style={{ background: `radial-gradient(circle, ${BRAND_ORANGE} 0%, transparent 70%)` }}
        />

        <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionTag>Join The Team</SectionTag>
          </motion.div>

          <motion.h1
            className="mt-6 font-black leading-[0.9] text-white uppercase"
            style={{
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              letterSpacing: '-0.02em',
              fontFamily: FONTS.saira,
            }}
          >
            {'WE ARE '.split('').map((c, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: 'easeOut' }}>
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
            <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#F05A28] to-[#9c2f0a]">
              {'HIRING'.split('').map((c, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 + i * 0.05, ease: 'easeOut' }} className="inline-block">
                  {c}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
            className="max-w-2xl mx-auto mt-8 text-sm leading-relaxed text-gray-400 md:text-base"
          >
            Join a team of passionate designers, developers, and strategists building world-class digital experiences. We are always looking for top talent to scale with us.
          </motion.p>
        </div>
      </section>

      {/* ── 2. PERKS & BENEFITS ── */}
      <section className="py-20 px-6 border-y border-white/5 bg-[#161616]">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-black uppercase md:text-5xl" style={{ fontFamily: FONTS.saira }}>
              Why Work <span className="text-[#F05A28]">With Us?</span>
            </h2>
            <p className="text-sm text-gray-500">We take care of our team so they can focus on doing their best work.</p>
          </motion.div>

          <motion.div 
            variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {perks.map((perk, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ y: -5 }} className="bg-[#111] border border-white/10 p-8 rounded-3xl shadow-lg group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#F05A28]/20 transition-colors duration-300">
                  <perk.icon size={24} className="text-[#F05A28]" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{perk.title}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 3. OPEN POSITIONS ── */}
      <section className="relative px-6 py-24">
        <div className="max-w-5xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col items-center justify-between gap-6 mb-16 md:flex-row"
          >
            <div>
              <h2 className="text-4xl font-black uppercase md:text-6xl" style={{ fontFamily: FONTS.saira }}>
                Open <span className="text-transparent" style={{ WebkitTextStroke: '1px #F05A28' }}>Positions</span>
              </h2>
            </div>
            <div className="flex gap-2">
              <span className="px-4 py-1.5 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest bg-white/5">{jobs.length} Roles Available</span>
            </div>
          </motion.div>

          <motion.div 
            variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            className="space-y-5"
          >
            {jobs.map((job, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ scale: 1.01, x: 10 }}
                className="group relative bg-[#161616] border border-white/10 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 cursor-pointer overflow-hidden transition-all duration-500 hover:border-[#F05A28]/50 hover:shadow-[0_20px_40px_rgba(240,90,40,0.1)]"
              >
                {/* Hover Glow Effect */}
                <div className="absolute top-0 left-0 w-2 h-full bg-[#F05A28] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="z-10 flex-1 min-w-0 pl-2">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#F05A28]/10 text-[#F05A28] text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Briefcase size={12}/> {job.dept}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Clock size={12}/> {job.type}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <MapPin size={12}/> {job.location}
                    </span>
                  </div>
                  
                  <h3 className="font-black text-2xl md:text-3xl text-white uppercase tracking-wide mb-3 group-hover:text-[#F05A28] transition-colors" style={{ fontFamily: FONTS.saira }}>
                    {job.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-gray-400">{job.desc}</p>
                </div>

                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#F05A28] group-hover:border-[#F05A28] transition-all duration-300 flex-shrink-0 z-10">
                  <ArrowRight size={20} className="transition-transform duration-300 group-hover:-rotate-45" />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* ── 4. CTA SECTION ── */}
      <section className="px-6 py-20 mb-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-gradient-to-br from-[#F05A28] to-[#9c2f0a] rounded-[2.5rem] p-12 md:p-16 text-center shadow-[0_20px_50px_rgba(240,90,40,0.3)] relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
            
            <div className="relative z-10">
              <h2 className="mb-4 text-3xl font-black text-white uppercase md:text-5xl" style={{ fontFamily: FONTS.saira }}>
                Don't See Your Role?
              </h2>
              <p className="max-w-lg mx-auto mb-8 text-sm text-white/90 md:text-base">
                We're always on the lookout for talented individuals. Send us your resume and portfolio, and we'll reach out when a suitable position opens up.
              </p>
              <Link to="/contact">
                <motion.button 
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="bg-white text-[#F05A28] px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 mx-auto"
                >
                  Drop your Resume <ArrowRight size={16} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  )
}