import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { 
  ArrowRight, ArrowUpRight, Mail, Phone, Send, Code, Palette, Smartphone, 
  Globe, Rocket, Search, Database, Atom, Clipboard, Star, 
  ChevronRight, Wind, MonitorSmartphone, PenTool, Layout, Box 
} from 'lucide-react'
import Marquee from '../components/Marquee'
import SectionTag from '../components/SectionTag'
import useReveal from '../components/useReveal'

// ── Config ─────────────────────────────────────────────────
const FONTS = {
  saira: "'Saira Extra Condensed', sans-serif",
  league: "'League Spartan', sans-serif",
  k2d: "'K2D', sans-serif",
}
const BRAND_ORANGE = '#F05A28'

const marqueeItems = [
  'Web Development', 'Mobile App', 'Desktop Apps', 'UI/UX Design', 'SEO', 'Brand Identity', 'E-Commerce', 'Digital Strategy'
]

const testimonials = [
  { name: 'John Doe', role: 'Director', company: 'ABCD Company', rating: 5, highlight: false, text: 'A bold, dark-themed website for a next generation social music platform that connects. The results exceeded every expectation.' },
  { name: 'Sara Reyes', role: 'Marketing Dir.', company: 'Luminary', rating: 5, highlight: true, text: 'A bold, dark-themed website for a next generation social music platform that connects. Seamless experience and outstanding support.' },
  { name: 'Amir Karimi', role: 'CEO', company: 'TechFlow Inc.', rating: 5, highlight: false, text: 'A bold, dark-themed website for a next generation social music platform that connects. Highly recommended for modern brands.' },
  { name: 'Priya Nair', role: 'CTO', company: 'DataSpark', rating: 5, highlight: true, text: 'A bold, dark-themed website for a next generation social music platform that connects. Clean code, fast performance, great design.' },
]

const leftCards = testimonials.map((t, i) => ({ ...t, highlight: i % 2 === 1 }))
const rightCards = testimonials.map((t, i) => ({ ...t, highlight: i % 2 === 0 }))

// ── Projects Data (For Accountability Scroll Section) ──────
const projectsData = [
  {
    id: 1,
    name: "Salary Management System",
    stack: "React.js, Node.js, PostgreSQL, Tailwind CSS",
    desc: "A bold, dark-themed dashboard for enterprise payroll management with real-time analytics and data visualization.",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "E-Commerce Platform",
    stack: "Next.js, Stripe API, Sanity CMS, Framer Motion",
    desc: "High-conversion online store with seamless checkout processing and automated inventory management tools.",
    img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Fintech Dashboard",
    stack: "Flutter, Firebase, REST APIs",
    desc: "Secure and scalable financial analytics mobile platform tailored for modern banking solutions and investments.",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
  }
]

// ── Reveal Wrapper ─────────────────────────────────────────
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── Main Home Component ────────────────────────────────────
export default function Home() {
  const revealRef = useReveal()
  
  // -- SCROLL ANIMATION HOOKS FOR PROJECTS SECTION --
  const projectsRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: projectsRef,
    offset: ["start start", "end end"]
  })

  // Card 1 (Top) Transforms
  const y1 = useTransform(scrollYProgress, [0, 0.3], ["0vh", "120vh"])
  const opacity1 = useTransform(scrollYProgress, [0.2, 0.3], [1, 0])

  // Card 2 (Middle) Transforms
  const scale2 = useTransform(scrollYProgress, [0, 0.3], [0.9, 1])
  const rotate2 = useTransform(scrollYProgress, [0, 0.3], ["-4deg", "0deg"])
  const y2 = useTransform(scrollYProgress, [0.4, 0.7], ["0vh", "120vh"])
  const opacity2 = useTransform(scrollYProgress, [0.6, 0.7], [1, 0])

  // Card 3 (Bottom) Transforms
  const scale3 = useTransform(scrollYProgress, [0, 0.3, 0.4, 0.7], [0.8, 0.9, 0.9, 1])
  const rotate3 = useTransform(scrollYProgress, [0, 0.3, 0.4, 0.7], ["4deg", "-4deg", "-4deg", "0deg"])

  // Explore Button Transforms
  const btnOpacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1])
  const btnY = useTransform(scrollYProgress, [0.8, 0.9], ["20px", "0px"])
  const btnPointer = useTransform(scrollYProgress, [0.8, 0.9], ["none", "auto"])

  // Combine transforms for map rendering
  const cardsStack = [
    { data: projectsData[2], style: { scale: scale3, rotate: rotate3, zIndex: 10 } }, // Card 3 (Bottom)
    { data: projectsData[1], style: { y: y2, scale: scale2, rotate: rotate2, opacity: opacity2, zIndex: 20 } }, // Card 2
    { data: projectsData[0], style: { y: y1, rotate: 0, opacity: opacity1, zIndex: 30 } } // Card 1 (Top)
  ]

  return (
<main ref={revealRef} className="bg-[#111] overflow-clip" style={{ fontFamily: FONTS.league }}>      
      {/* ── 1. HERO ── */}
      <section className="relative flex flex-col justify-center min-h-screen px-6 pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(240,90,40,0.12) 0%, transparent 70%)' }}
        />
        
        <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
          <Reveal>
            <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center shadow-lg">
              <div className="relative w-8 h-8">
                <div className="absolute bottom-0 left-0 w-2 h-5 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 w-2 h-8 -translate-x-1/2 rounded-full left-1/2" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 right-0 w-2 h-3 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-black leading-[0.9] text-white mb-6"
              style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}>
              reach the next generation of<br />
              <span style={{ color: BRAND_ORANGE }}>coding and developing.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="max-w-lg mx-auto mb-10 text-base leading-relaxed text-gray-400">
              A bold, dark-themed website for a next-generation social music platform that connects
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-gray-200 transition-all duration-300 hover:-translate-y-1">
                Talk To Us
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase hover:border-white/60 hover:bg-white/5 transition-all duration-300 hover:-translate-y-1">
                Talk To Us
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute flex flex-col items-center gap-2 bottom-8 right-8">
          <span className="text-[10px] text-gray-500 uppercase tracking-[3px] [writing-mode:vertical-rl]">Scroll</span>
          <div className="w-px h-16 bg-gradient-to-b from-[#F05A28] to-transparent" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee items={marqueeItems} />

      {/* ── 2. WHY CHOOSE ── */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="mb-8 font-black text-gray-900" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Why Choose</h2>
            <div className="w-20 h-20 mx-auto rounded-2xl bg-[#111] border border-white/10 flex items-center justify-center mb-8 shadow-lg">
              <div className="relative w-10 h-10">
                <div className="absolute bottom-0 left-0 w-2.5 h-6 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-10 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 right-0 w-2.5 h-4 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
              </div>
            </div>
            <div className="w-full h-px bg-gray-200" />
          </Reveal>
        </div>
      </section>

      {/* ── 3. SERVICES BENTO (Updated Layout with Tech Stack Animations) ── */}
      <section className="py-32 px-6 bg-[#111]">
        <div className="grid max-w-5xl grid-cols-1 gap-6 pt-10 mx-auto lg:grid-cols-3 lg:gap-8">
          
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:gap-8">
            <div className="group bg-[#161616] rounded-[32px] p-8 border border-white/10 shadow-[inset_0_0_30px_rgba(255,255,255,0.03),0_10px_40px_rgba(0,0,0,0.5)] flex-1 flex flex-col items-center justify-center min-h-[260px] transition-all duration-300 hover:border-white/20">
              <h3 className="mb-6 text-2xl font-black leading-tight tracking-wide text-center text-white" style={{ fontFamily: FONTS.saira }}>
                Web<br />Development
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  { name: 'React', icon: Atom },
                  { name: 'Next.js', icon: Globe },
                  { name: 'Tailwind', icon: Wind },
                  { name: 'Node.js', icon: Database }
                ].map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1), type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-gray-400 cursor-default hover:border-[#F05A28]/50 hover:text-white hover:bg-[#F05A28]/5 transition-colors uppercase tracking-wider shadow-sm"
                    style={{ fontFamily: FONTS.league }}
                  >
                    <t.icon size={13} className="text-[#F05A28]" />
                    {t.name}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="group bg-[#161616] rounded-[32px] p-8 border border-white/10 shadow-[inset_0_0_30px_rgba(255,255,255,0.03),0_10px_40px_rgba(0,0,0,0.5)] flex-1 flex flex-col items-center justify-center min-h-[260px] transition-all duration-300 hover:border-white/20">
              <h3 className="mb-6 text-2xl font-black leading-tight tracking-wide text-center text-white" style={{ fontFamily: FONTS.saira }}>
                Mobile Apps
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  { name: 'Flutter', icon: Smartphone },
                  { name: 'React Native', icon: Atom },
                  { name: 'iOS', icon: MonitorSmartphone },
                  { name: 'Android', icon: Smartphone }
                ].map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1), type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-gray-400 cursor-default hover:border-[#F05A28]/50 hover:text-white hover:bg-[#F05A28]/5 transition-colors uppercase tracking-wider shadow-sm"
                    style={{ fontFamily: FONTS.league }}
                  >
                    <t.icon size={13} className="text-[#F05A28]" />
                    {t.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="relative flex flex-col">
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-28 h-28 bg-[#0A0A0A] rounded-[28px] border border-[#F05A28]/30 flex items-center justify-center shadow-[0_10px_30px_rgba(240,90,40,0.2)] z-20">
              <div className="relative w-12 h-12">
                <div className="absolute bottom-0 left-0 w-3 rounded-full h-7" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 w-3 h-12 -translate-x-1/2 rounded-full left-1/2" style={{backgroundColor: BRAND_ORANGE}}></div>
                <div className="absolute bottom-0 right-0 w-3 h-5 rounded-full" style={{backgroundColor: BRAND_ORANGE}}></div>
              </div>
            </div>
            <div className="bg-gradient-to-b from-[#F05A28] to-[#0A0A0A] rounded-[32px] p-8 pt-20 border border-[#F05A28]/30 shadow-[inset_0_0_50px_rgba(240,90,40,0.4),0_20px_50px_rgba(0,0,0,0.5)] h-full flex flex-col justify-center text-center relative z-10 min-h-[550px]">
              <p className="text-white/95 text-[16px] leading-[1.9] mb-10 font-medium">
                A bold, dark-themed website for a next-generation social music platform that connects independent artists with fans through immersive storytelling, vibrant n-inspired UX
              </p>
              <p className="text-white/95 text-[16px] leading-[1.9] font-medium">
                A bold, dark-themed website for a next-generation social music platform that connects
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-col gap-6 lg:gap-8">
            <div className="group bg-[#161616] rounded-[32px] p-8 border border-white/10 shadow-[inset_0_0_30px_rgba(255,255,255,0.03),0_10px_40px_rgba(0,0,0,0.5)] flex-[1.5] flex flex-col items-center justify-center min-h-[380px] transition-all duration-300 hover:border-white/20">
              <h3 className="mb-6 text-2xl font-black leading-tight tracking-wide text-center text-white" style={{ fontFamily: FONTS.saira }}>
                UI/UX Design
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {[
                  { name: 'Figma', icon: PenTool },
                  { name: 'Framer', icon: Layout },
                  { name: 'Webflow', icon: Globe },
                  { name: 'Spline', icon: Box }
                ].map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1), type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-gray-400 cursor-default hover:border-[#F05A28]/50 hover:text-white hover:bg-[#F05A28]/5 transition-colors uppercase tracking-wider shadow-sm"
                    style={{ fontFamily: FONTS.league }}
                  >
                    <t.icon size={13} className="text-[#F05A28]" />
                    {t.name}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-[#161616] rounded-[32px] p-6 border border-white/10 shadow-[inset_0_0_30px_rgba(255,255,255,0.03),0_10px_40px_rgba(0,0,0,0.5)] flex-1 flex items-center justify-center min-h-[140px] transition-all duration-300 hover:border-white/20">
              <h3 className="font-black text-white text-[22px] text-center leading-tight tracking-wide" style={{ fontFamily: FONTS.saira }}>
                Global<br />Engineering Presence.
              </h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 4. SMART. SCALABLE. ── */}
      <section className="px-6 py-24 bg-white">
        <div className="grid items-center max-w-6xl grid-cols-1 gap-12 mx-auto lg:grid-cols-2">
          <Reveal>
            <h2 className="font-black text-gray-900 leading-[0.9] mb-4" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Smart. Scalable.<br /><span style={{ color: BRAND_ORANGE }}>Built for Growth.</span>
            </h2>
            <p className="mb-2 text-sm font-bold leading-relaxed text-gray-600">A bold, dark-themed website for a next-generation</p>
            <p className="max-w-md text-sm leading-relaxed text-gray-400">
              We craft digital experiences that don't just look good — they perform, convert, and scale with your business.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-4">
            {[
              { title: 'WEB DEVELOPMENT', tags: ['react', 'next js', 'vue.js'], img: 'bg-gray-100' },
              { title: 'UI/UX DESIGN', tags: ['figma', 'next js', 'vue.js'], img: 'bg-gray-200' },
              { title: 'MOBILE APPS', tags: ['flutter', 'react native'], img: 'bg-gray-100' },
            ].map((item, i) => (
              <div key={i} className={`${item.img} border border-gray-200 rounded-2xl p-5 flex flex-col gap-3 hover:shadow-lg transition-shadow`}>
                <h4 className="text-sm font-bold text-gray-900 uppercase">{item.title}</h4>
                <p className="text-xs text-gray-500">A bold, dark-themed website for a next-generation</p>
                <div className="flex gap-2 mt-1">
                  {item.tags.map(t => (
                    <span key={t} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] text-gray-500">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── 5. ACCOUNTABILITY (Sticky Scroll Projects Section) ── */}
      {/* 300vh gives enough scroll distance for the 3 cards to animate smoothly */}
      <section ref={projectsRef} className="relative h-[300vh] bg-[#111]">
        
        {/* Sticky wrapper stays on screen while user scrolls the 300vh height */}
        <div className="sticky top-0 flex flex-col items-center justify-center w-full h-screen px-4 overflow-hidden">
          
          {/* Headers (Always visible) */}
          <div className="absolute left-0 z-50 w-full text-center top-12 md:top-24">
            <h2 className="mb-1 font-black text-gray-400 md:mb-2" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              Where Technology Meet
            </h2>
            <h2 className="font-black text-[#F05A28]" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              Accountability.
            </h2>
          </div>

          {/* Cards Stack Container */}
          <div className="relative w-full max-w-[900px] h-[450px] md:h-[550px] mt-20 md:mt-24">
            
            {/* Orange Base Base (Static, slightly rotated) */}
            <motion.div className="absolute inset-0 bg-[#F05A28] rounded-[32px] md:rounded-[40px] shadow-2xl" style={{ rotate: 5, scale: 0.85 }} />

            {/* Loop through cards and apply specific scroll transforms */}
            {cardsStack.map((card) => (
              <motion.div
                key={card.data.id}
                className="absolute inset-0 rounded-[32px] md:rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden bg-[#1A1A1A] border border-white/10"
                style={card.style}
              >
                {/* Background Image */}
                <img src={card.data.img} alt={card.data.name} className="absolute inset-0 z-0 object-cover w-full h-full opacity-70" />
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/90" />

                {/* Project Title (Top Right) */}
                <div className="absolute top-6 right-6 md:top-10 md:right-10 text-right z-20 max-w-[200px] md:max-w-[320px]">
                  <h3 className="text-white text-2xl md:text-[32px] font-medium leading-tight drop-shadow-lg" style={{ fontFamily: FONTS.league }}>
                    {card.data.name}
                  </h3>
                </div>

                {/* Glassmorphism Bottom Panel (Tech Stack & Description) */}
                <div className="absolute bottom-0 left-0 w-full min-h-[140px] md:h-[130px] bg-[#111]/30 backdrop-blur-xl border-t border-white/20 flex flex-col md:flex-row z-20">
                  
                  {/* Left: Tech Stack */}
                  <div className="relative flex flex-col justify-center flex-1 p-5 border-b md:p-8 md:border-b-0 md:border-r border-white/10">
                    <span className="text-gray-300 text-[10px] md:text-[11px] font-bold uppercase tracking-[2px] mb-1.5">Tech Stack</span>
                    <p className="text-sm font-medium leading-relaxed text-white md:text-base drop-shadow-md">{card.data.stack}</p>
                  </div>
                  
                  {/* Right: Description */}
                  <div className="flex flex-col justify-center flex-1 p-5 md:p-8">
                    <span className="text-gray-300 text-[10px] md:text-[11px] font-bold uppercase tracking-[2px] mb-1.5">Project Details</span>
                    <p className="text-xs font-medium leading-relaxed text-white/90 md:text-sm line-clamp-2 drop-shadow-md">{card.data.desc}</p>
                  </div>
                  
                </div>
              </motion.div>
            ))}
          </div>

          {/* Explore More Button (Fades in at the end of scroll) */}
          <motion.div 
            style={{ opacity: btnOpacity, y: btnY, pointerEvents: btnPointer }} 
            className="absolute z-50 bottom-10 md:bottom-16"
          >
            <Link to="/portfolio" className="inline-flex items-center gap-3 bg-[#F05A28] text-white px-7 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#d94b1e] transition-all shadow-[0_10px_30px_rgba(240,90,40,0.3)] hover:-translate-y-1">
              Explore more 
              <span className="flex items-center justify-center w-6 h-6 border-2 border-white rounded-full">
                <ArrowUpRight size={14} strokeWidth={3} />
              </span>
            </Link>
          </motion.div>

        </div>
      </section>

      {/* ── 6. NEWSLETTER ── */}
      <section className="px-6 py-16 mt-10 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="mb-1 font-black text-gray-400" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>Subscribe to our</h2>
            <h2 className="mb-8 font-black text-gray-900" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              <span style={{ color: BRAND_ORANGE }}>News Letter.</span>
            </h2>
            <button className="inline-flex items-center gap-2 bg-[#F05A28] text-white px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#d94b1e] transition-all">
              Subscribe <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── 7. START PROJECT ── */}
      <section className="px-6 py-6">
        <div className="max-w-6xl mx-auto bg-[#111] border border-white/5 rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
          
          <Reveal className="relative z-10 md:w-1/2">
            <h3 className="mb-4 font-black leading-tight text-white" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              <span style={{ color: BRAND_ORANGE }}>Start</span> to Build<br />Your <span style={{ color: BRAND_ORANGE }}>Project.</span>
            </h3>
            <p className="max-w-sm mb-6 text-sm text-gray-400">A bold, dark-themed website for a next-generation social music platform that connects</p>
            <Link to="/contact" className="inline-flex items-center gap-2 py-3 text-sm font-bold tracking-widest text-black uppercase transition-all bg-white rounded-full px-7 hover:bg-gray-200">
              Talk To Us
            </Link>
          </Reveal>

          <Reveal delay={0.2} className="relative z-10 flex justify-end gap-4 md:w-1/2">
            <div className="w-32 h-24 rounded-2xl bg-gradient-to-br from-[#F05A28] to-[#111] opacity-80" />
            <div className="w-32 h-24 rounded-2xl bg-gradient-to-br from-[#F05A28] to-[#111] mt-8 opacity-60" />
          </Reveal>
        </div>
      </section>

      {/* ── 8. WORKFLOW ── */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-16 text-center">
            <h2 className="mb-4 font-black leading-none text-gray-900" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Our <span style={{ color: BRAND_ORANGE }}>Workflow</span>
            </h2>
            <p className="max-w-md mx-auto text-sm text-gray-500">A bold, dark-themed website for a next-generation social music platform that connects</p>
          </Reveal>

          <div className="relative grid grid-cols-2 gap-6 md:grid-cols-5">
            <div className="absolute left-0 z-0 hidden w-full h-px bg-gray-200 md:block top-12" />
            
            {[
              { icon: Search, title: 'Discovery', num: '01' },
              { icon: Palette, title: 'UX/UI Design', num: '02' },
              { icon: Code, title: 'Development', num: '03' },
              { icon: Clipboard, title: 'Testing', num: '04' },
              { icon: Rocket, title: 'Launch', num: '05' },
            ].map((step, i) => (
              <Reveal key={i} delay={i * 0.1} className="relative z-10 flex flex-col items-center text-center">
                <div className="relative flex items-center justify-center w-16 h-16 mb-4 bg-white border border-gray-200 shadow-sm rounded-2xl">
                  <step.icon size={24} className="text-[#F05A28]" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#111] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{step.num}</span>
                </div>
                <h4 className="mb-1 text-sm font-bold text-gray-900">{step.title}</h4>
                <p className="text-xs leading-relaxed text-gray-400">A bold, dark-themed website for a next-generation social music platform that connects</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. WHAT PEOPLES SAY ── */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 text-center">
            <h2 className="mb-4 font-black leading-none text-gray-900" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(3rem, 7vw, 5rem)' }}>
              What <span style={{ color: BRAND_ORANGE }}>peoples</span> say
            </h2>
            <p className="max-w-md mx-auto mb-8 text-sm text-gray-500">A bold, dark-themed website for a next-generation social music platform that connects</p>
            <button className="inline-flex items-center gap-2 bg-[#F05A28] text-white px-7 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#d94b1e] transition-all">
              Subscribe <ArrowRight size={16} />
            </button>
          </Reveal>

          <div className="grid items-start grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-8">
              <div className="space-y-6">
                {leftCards.map((t, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.02, y: -4 }} className={`rounded-3xl p-6 ${t.highlight ? 'bg-[#1C1C1C] text-white' : 'bg-white border border-gray-200'}`}>
                    <p className="mb-4 text-sm leading-relaxed opacity-80">{t.text}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${t.highlight ? 'bg-[#F05A28] text-white' : 'bg-[#111] text-white'}`}>JD</div>
                        <div>
                          <div className="text-sm font-bold">{t.name}</div>
                          <div className="text-xs opacity-60">{t.role} - {t.company}</div>
                        </div>
                      </div>
                      <div className="flex gap-0.5">{Array(5).fill(0).map((_, j) => <Star key={j} size={12} className="fill-[#F05A28] text-[#F05A28]" />)}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Reveal delay={0.2} className="p-8 text-center bg-white border border-gray-100 shadow-sm rounded-3xl">
                <h3 className="mb-3 font-black leading-tight text-gray-900 uppercase" style={{ fontFamily: FONTS.saira, fontSize: '1.4rem' }}>
                  WE BUILD OUR STORY<br /><span style={{ color: BRAND_ORANGE }}>WITH CLIENT SATISFACTION</span>
                </h3>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="flex gap-0.5">{Array(5).fill(0).map((_, j) => <Star key={j} size={14} className="fill-[#F05A28] text-[#F05A28]" />)}</div>
                  <span className="text-sm font-bold text-gray-900">4.9/5.0</span>
                </div>
                <div className="flex justify-center mb-5">
                  {['JD','SR','AK','JI'].map((init, i) => (
                    <div key={i} className="flex items-center justify-center w-10 h-10 text-xs font-bold text-white border-2 border-white rounded-full"
                      style={{ backgroundColor: i % 2 === 0 ? '#111' : BRAND_ORANGE, marginLeft: i === 0 ? 0 : -12, zIndex: 5-i, position: 'relative' }}>{init}</div>
                  ))}
                </div>
                <Link to="/testimonials" className="inline-flex items-center gap-2 bg-[#F05A28] text-white px-7 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#d94b1e] transition-all">
                  View All Reviews <ArrowRight size={16} />
                </Link>
              </Reveal>
            </div>

            <div className="pt-12 space-y-6 md:pt-0">
              {rightCards.map((t, i) => (
                <motion.div key={i} whileHover={{ scale: 1.02, y: -4 }} className={`rounded-3xl p-6 ${t.highlight ? 'bg-[#1C1C1C] text-white' : 'bg-white border border-gray-200'}`}>
                  <p className="mb-4 text-sm leading-relaxed opacity-80">{t.text}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${t.highlight ? 'bg-[#F05A28] text-white' : 'bg-[#111] text-white'}`}>JD</div>
                      <div>
                        <div className="text-sm font-bold">{t.name}</div>
                        <div className="text-xs opacity-60">{t.role} - {t.company}</div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">{Array(5).fill(0).map((_, j) => <Star key={j} size={12} className="fill-[#F05A28] text-[#F05A28]" />)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. CONTACT US ── */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 text-center">
            <h2 className="mb-4 font-black leading-none text-gray-900" style={{ fontFamily: FONTS.saira, fontSize: 'clamp(3rem, 7vw, 5rem)' }}>
              Contact <span style={{ color: BRAND_ORANGE }}>Us</span>
            </h2>
            <p className="max-w-md mx-auto text-sm text-gray-500">A bold, dark-themed website for a next generation social music platform that connects</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="p-8 bg-white border border-gray-200 shadow-sm rounded-3xl">
              <h3 className="mb-6 text-xl font-bold text-gray-900" style={{ fontFamily: FONTS.saira }}>Tell us about your Idea</h3>
              <form className="space-y-4">
                {['Full Name', 'Email', 'Contact Number'].map((label) => (
                  <div key={label}>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">{label}</label>
                    <input className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#F05A28] transition-colors" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">Message</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#F05A28] transition-colors resize-none" />
                </div>
                <button type="button" className="w-full bg-[#111] text-white py-3.5 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-[#222] transition-all flex items-center justify-center gap-2">
                  Send Message <Send size={16} />
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.2} className="flex flex-col gap-5">
              <div className="flex items-center gap-4 p-6 bg-white border border-gray-200 rounded-3xl">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[#F05A28]"><Mail size={20} /></div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Email Us</div>
                  <div className="font-bold text-gray-900">Sample@Gmail.Com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-white border border-gray-200 rounded-3xl">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[#F05A28]"><Phone size={20} /></div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Call Us</div>
                  <div className="font-bold text-gray-900">07123456789</div>
                </div>
              </div>
              <div className="bg-[#F05A28] rounded-3xl p-6 text-white flex flex-col justify-between min-h-[140px] relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
                <div className="relative z-10">
                  <div className="mb-1 text-xs tracking-widest uppercase opacity-80">Let's Build Your Dream Project</div>
                  <div className="mb-2 text-lg font-bold">Schedule A Call For 30 Minutes</div>
                  <div className="text-sm opacity-90">A bold, dark-themed website for a next generation social music platform</div>
                </div>
                <button className="relative z-10 mt-4 bg-white text-[#F05A28] px-5 py-2.5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center gap-2 w-fit">
                  Schedule A Call <ChevronRight size={16} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 bg-[#111] border-t border-white/5 text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} Agency. Smart. Scalable. Built for Growth.
      </footer>
    </main>
  )
}