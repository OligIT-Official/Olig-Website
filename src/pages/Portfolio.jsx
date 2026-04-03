import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion'
import { Search, ArrowRightCircle } from 'lucide-react'

// --- Custom Number Counter Animation Component ---
const AnimatedNumber = ({ value, suffix = "" }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 })

  useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, value, motionValue])

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) ref.current.textContent = Math.round(latest) + suffix
    })
  }, [springValue, suffix])

  return <span ref={ref}>0{suffix}</span>
}

const filters = ['ALL', 'WEB DEVELOPMENT', 'UI/UX DESIGN', 'DESKTOP APPLICATIONS', 'SEO OPTIMIZATION']

const projects = [
  { 
    id: 1, title: 'E-Commerce Website', cat: 'WEB DEVELOPMENT', badge: 'web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', 
    desc: 'A bold, dark-themed website for a next generation social music platform that A bold, dark-themed website for a next generation social music platform that connects', 
  },
  { 
    id: 2, title: 'Music App UI', cat: 'UI/UX DESIGN', badge: 'ui/ux',
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=800&auto=format&fit=crop',
    desc: 'A bold, dark-themed website for a next generation social music platform that A bold, dark-themed website for a next generation social music platform that connects', 
  },
  { 
    id: 3, title: 'Inventory System', cat: 'DESKTOP APPLICATIONS', badge: 'desktop',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    desc: 'A bold, dark-themed website for a next generation social music platform that A bold, dark-themed website for a next generation social music platform that connects', 
  },
]

const ReactIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-800 transition-transform duration-300 group-hover:text-[#FF6130] group-hover:scale-110 group-hover:rotate-12"><circle cx="12" cy="12" r="2"></circle><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)"></ellipse></svg>
)

const AwsIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-gray-800 transition-transform duration-300 group-hover:text-[#FF6130] group-hover:scale-110 group-hover:-rotate-12"><path d="M14.07 15.65c-.86-.53-1.62-.97-2.3-1.3l-.22-.1c-.42-.2-.73-.34-.94-.4a1.86 1.86 0 0 1-.58-.28c-.2-.15-.36-.36-.45-.63-.1-.3-.08-.66.08-1.07.15-.4.43-.76.84-1.07.42-.32.96-.54 1.63-.66.65-.13 1.45-.14 2.37-.03.93.1 1.95.27 3.06.5.34.07.64.22.9.44.25.22.42.48.5.78l.3 1.34c.05.23.03.43-.07.6-.1.17-.26.3-.47.4a1.72 1.72 0 0 1-.68.16 2.1 2.1 0 0 1-.8-.11c-.55-.18-1.16-.32-1.84-.42a7.3 7.3 0 0 0-1.84 0c-.45.06-.82.17-1.12.33-.28.16-.48.36-.6.6-.12.24-.13.5-.02.77.1.28.32.55.66.83.33.27.76.54 1.3.82.52.27 1.15.54 1.88.82.8.3 1.56.66 2.26 1.05.7.4 1.28.84 1.73 1.35.45.5.76 1.08.93 1.7.17.64.18 1.35.04 2.12-.15.8-.46 1.55-.95 2.22-.48.68-1.12 1.25-1.9 1.7-1.65.98-3.66 1.48-6.03 1.5-2.2-.02-4.22-.4-6.04-1.14-.38-.16-.68-.38-.9-.67-.23-.3-.32-.63-.28-1l.3-1.42c.04-.2.15-.38.33-.53.18-.15.4-.25.66-.3.26-.06.55-.07.86-.03.68.15 1.42.34 2.2.55.8.2 1.58.33 2.36.4.78.06 1.53.05 2.25-.03.65-.1 1.2-.24 1.63-.44.43-.2.75-.46.96-.78.22-.32.32-.67.3-.1.04-.37-.1-.66-.33-1.04-.24-.37-.62-.7-1.15-1.02-.5-.3-1.13-.6-1.87-.9l-2.07-1.05z" /></svg>
)

export default function Portfolio() {
  const [active, setActive] = useState('ALL')
  const filtered = active === 'ALL' ? projects : projects.filter(p => p.cat === active)

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } }
  }

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-[#FF6130] selection:text-white">
      
      <style dangerouslySetInnerHTML={{__html: `
        .bg-grid-dark {
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
      `}} />

      {/* Hero Section */}
      <section className="relative bg-[#1a1a1a] pt-32 pb-40 px-6 overflow-hidden bg-grid-dark border-b border-white/10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 flex flex-col items-center max-w-4xl mx-auto text-center">
          
          <motion.div variants={itemVariants} className="overflow-hidden">
            <h1 className="font-black leading-none uppercase"
              style={{
                fontSize: 'clamp(4rem, 12vw, 10rem)',
                letterSpacing: '0.02em',
                background: 'linear-gradient(180deg, #FF7B47 0%, #D44212 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'Impact, sans-serif' 
              }}>
              All Projects
            </h1>
          </motion.div>

          <motion.p variants={itemVariants} className="max-w-2xl mt-6 text-lg leading-relaxed text-gray-400">
            A bold, dark-themed website for a next-generation social music platform that connects
          </motion.p>

          <motion.div variants={itemVariants}>
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(255, 97, 48, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 bg-[#FF6130] hover:bg-[#E04D20] text-white font-bold py-4 px-10 rounded-full transition-colors tracking-wide text-sm">
              ADD A REVIEW
            </motion.button>
          </motion.div>

        </motion.div>
      </section>

      {/* Stats Section with Counting Animation */}
      <div className="relative z-20 px-6 mx-auto -mt-20 max-w-7xl">
        <div className="flex flex-wrap justify-center gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, type: "spring" }}
            className="bg-white rounded-[2rem] border border-gray-100 py-8 px-12 shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center min-w-[250px] hover:-translate-y-2 transition-transform duration-300">
            <h2 className="text-6xl font-black tracking-tighter text-black">
              <AnimatedNumber value={7} suffix="+" />
            </h2>
            <p className="mt-2 text-sm font-semibold tracking-wider text-gray-400 uppercase">Projects</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, type: "spring" }}
            className="bg-white rounded-[2rem] border border-gray-100 py-8 px-12 shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center min-w-[250px] hover:-translate-y-2 transition-transform duration-300">
            <h2 className="text-6xl font-black tracking-tighter text-black">
              <AnimatedNumber value={100} suffix="%" />
            </h2>
            <p className="mt-2 text-sm font-semibold tracking-wider text-gray-400 uppercase">Client Satisfaction</p>
          </motion.div>
        </div>
      </div>

      {/* Filters & Search Section */}
      <section className="px-6 pt-20 pb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="pb-4 mx-auto border-b border-gray-200 max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64 group">
              <input 
                type="text" 
                placeholder="search" 
                className="w-full border border-gray-300 rounded-full py-2.5 px-6 pl-12 text-sm focus:outline-none focus:border-[#FF6130] focus:ring-1 focus:ring-[#FF6130] transition-all text-gray-600"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#FF6130] transition-colors" size={16} />
            </div>

            {/* Sliding Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {filters.map(f => (
                <button 
                  key={f} 
                  onClick={() => setActive(f)}
                  className={`relative px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                    active === f ? 'text-black' : 'text-gray-400 hover:text-black'
                  }`}>
                  {/* Active Pill Animation */}
                  {active === f && (
                    <motion.div 
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-[#FFDECE] border border-[#FF6130] rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              ))}
            </div>

          </div>
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section className="py-10 px-6 min-h-[500px]">
        <div className="mx-auto max-w-7xl">
          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div 
                  key={p.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.8, y: 30 }} 
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }} 
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group bg-white border border-gray-200 rounded-[2.5rem] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(255,97,48,0.1)] hover:border-[#FF6130]/30 transition-all duration-500 cursor-pointer flex flex-col">
                  
                  {/* Card Image with Zoom effect */}
                  <div className="relative w-full h-56 p-4 pb-0 overflow-hidden bg-gray-100">
                    <div className="w-full h-full overflow-hidden rounded-t-[1.5rem]">
                      <img 
                        src={p.image} 
                        alt={p.title} 
                        className="object-cover w-full h-full transition-transform duration-700 ease-out transform group-hover:scale-110" 
                      />
                    </div>
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="absolute top-6 right-6 bg-[#FF6130] text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      {p.badge}
                    </motion.div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col flex-grow p-8">
                    <h3 className="font-bold text-xl text-black mb-3 group-hover:text-[#FF6130] transition-colors">{p.title}</h3>
                    <p className="flex-grow mb-6 text-sm leading-relaxed text-gray-500">
                      {p.desc}
                    </p>
                    
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-[#FF6130] font-semibold mb-3 text-sm">Tech Stack</p>
                      <div className="flex gap-4">
                        <ReactIcon />
                        <AwsIcon />
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="py-20 text-center text-gray-400">
              No projects found for this category.
            </motion.div>
          )}
        </div>
      </section>

      {/* Scroll Triggered CTA Section */}
      <section className="px-6 py-24 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
            className="bg-[#222222] bg-grid-dark rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-white/5 relative overflow-hidden group">
            
            {/* Subtle glow effect behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#FF6130] blur-[120px] opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none rounded-full" />

            <div className="relative z-10 max-w-xl text-center md:text-left">
              <h2 className="mb-3 text-3xl font-black tracking-wide text-white uppercase md:text-4xl">
                Let's Talk About <span className="text-[#FF6130]">Your Idea</span>
              </h2>
              <p className="text-sm text-gray-400 md:text-base">
                A bold, dark-themed website for a next-generation platform.
              </p>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 bg-white hover:bg-gray-100 text-[#FF6130] font-bold py-3.5 px-8 rounded-full flex items-center gap-3 transition-colors text-sm uppercase tracking-wider whitespace-nowrap group/btn shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Talk to us
              <ArrowRightCircle size={20} className="transition-transform group-hover/btn:translate-x-1" />
            </motion.button>
            
          </motion.div>
        </div>
      </section>

    </div>
  )
}