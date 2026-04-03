import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Monitor, Smartphone, Layers, AppWindow, BarChart2, MoreHorizontal } from 'lucide-react'
import Marquee from '../components/Marquee'
import SectionTag from '../components/SectionTag'
import useReveal from '../components/useReveal'

// 100% BULLETPROOF ICONS (Only using standard FontAwesome icons to prevent any crashes)
import { 
  FaReact, FaNodeJs, FaVuejs, FaCss3Alt, FaBootstrap, 
  FaMobileAlt, FaFire, FaApple, FaAppStore, 
  FaFigma, FaObjectGroup, FaSketch, FaPenNib, FaCube, 
  FaDesktop, FaWindows, FaMicrosoft, FaPython, FaCogs, 
  FaGoogle, FaChartLine, FaSearch, FaChartBar, FaGlobe, 
  FaAws, FaDocker, FaServer, FaCloud, FaGithub 
} from 'react-icons/fa'

const FONTS = {
  saira: "'Saira Extra Condensed', sans-serif",
  league: "'League Spartan', sans-serif",
  k2d: "'K2D', sans-serif",
}
const BRAND_ORANGE = '#F05A28'

const marqueeItems = [
  'Web Development', 'Mobile App Development', 'Desktop Applications',
  'UI/UX Design', 'SEO Optimisation', 'Other Services'
]

const services = [
  {
    id: 'web',
    icon: Monitor,
    label: 'Web Development',
    title: 'WEB DEVELOPMENT',
    desc: 'We build scalable, high-performance web applications using modern frameworks. From complex custom systems to fast ecommerce platforms.',
    features: ['Ecommerce platform', 'Custom CMS', 'API Integration', 'Performance Optimization', 'Security Hardening'],
    stack: ['React', 'Next.js', 'Vue.js', 'Tailwind', 'Bootstrap'],
    stackIcons: [
      <FaReact color="#61DAFB" size={22} />, 
      <FaNodeJs color="#339933" size={22} />, 
      <FaVuejs color="#4FC08D" size={22} />, 
      <FaCss3Alt color="#06B6D4" size={22} />, 
      <FaBootstrap color="#7952B3" size={22} />
    ],
  },
  {
    id: 'mobile',
    icon: Smartphone,
    label: 'Mobile App',
    title: 'MOBILE APP DEVELOPMENT',
    desc: 'We build cross-platform mobile applications that deliver native-like performance on both iOS and Android, using modern frameworks.',
    features: ['iOS Development', 'Android Development', 'Cross Platform', 'App Store Submission', 'Push Notifications'],
    stack: ['Flutter', 'React Native', 'Firebase', 'iOS', 'Swift'],
    stackIcons: [
      <FaMobileAlt color="#02569B" size={22} />, 
      <FaReact color="#61DAFB" size={22} />, 
      <FaFire color="#FFCA28" size={22} />, 
      <FaApple color="#000000" size={22} />, 
      <FaAppStore color="#007AFF" size={22} />
    ],
  },
  {
    id: 'uiux',
    icon: Layers,
    label: 'UI/UX Design',
    title: 'UI/UX DESIGN',
    desc: 'User-centered design that balances aesthetics with usability. We craft interfaces that guide users intuitively and convert visitors into loyal customers.',
    features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems', 'Usability Testing'],
    stack: ['Figma', 'Framer', 'Sketch', 'Illustrator', '3D Design'],
    stackIcons: [
      <FaFigma color="#F24E1E" size={22} />, 
      <FaObjectGroup color="#0055FF" size={22} />, 
      <FaSketch color="#F7B500" size={22} />, 
      <FaPenNib color="#FF9A00" size={22} />, 
      <FaCube color="#E85D26" size={22} />
    ],
  },
  {
    id: 'desktop',
    icon: AppWindow,
    label: 'Desktop Apps',
    title: 'DESKTOP APPLICATIONS',
    desc: 'High-performance desktop applications for Windows, macOS and Linux. We build robust software solutions using modern native frameworks.',
    features: ['Windows Apps', 'macOS Apps', 'Linux Support', 'Auto Updates', 'Offline-first'],
    stack: ['Electron', 'Windows', 'C#', 'Python', 'Rust'],
    stackIcons: [
      <FaDesktop color="#47848F" size={22} />, 
      <FaWindows color="#0078D6" size={22} />, 
      <FaMicrosoft color="#5C2D91" size={22} />, 
      <FaPython color="#3776AB" size={22} />, 
      <FaCogs color="#000000" size={22} />
    ],
  },
  {
    id: 'seo',
    icon: BarChart2,
    label: 'SEO',
    title: 'SEO OPTIMISATION',
    desc: 'Data-driven SEO strategies that boost your organic visibility, drive qualified traffic and deliver measurable growth. From technical audits to content strategy.',
    features: ['Technical SEO', 'On-page SEO', 'Link Building', 'Content Strategy', 'Analytics Setup'],
    stack: ['Analytics', 'Google', 'Traffic', 'Search', 'Global'],
    stackIcons: [
      <FaChartLine color="#E37400" size={22} />, 
      <FaGoogle color="#4285F4" size={22} />, 
      <FaChartBar color="#FF842A" size={22} />, 
      <FaSearch color="#FF642D" size={22} />, 
      <FaGlobe color="#4285F4" size={22} />
    ],
  },
  {
    id: 'other',
    icon: MoreHorizontal,
    label: 'Other',
    title: 'OTHER SERVICES',
    desc: 'From DevOps and cloud infrastructure to branding, video production and digital consulting — we cover a wide range of digital services to support your business.',
    features: ['Cloud & DevOps', 'Brand Identity', 'Video Production', 'Digital Consulting', 'API Integrations'],
    stack: ['AWS', 'Docker', 'Servers', 'Cloud', 'GitHub'],
    stackIcons: [
      <FaAws color="#232F3E" size={22} />, 
      <FaDocker color="#2496ED" size={22} />, 
      <FaServer color="#326CE5" size={22} />, 
      <FaCloud color="#844FBA" size={22} />, 
      <FaGithub color="#2088FF" size={22} />
    ],
  },
]

// ── NEW: Fixed, Beautiful "Tech Node / Hub" Design ──
function OrbitVisual({ service, active }) {
  const { stack, stackIcons, icon: ServiceIcon, label } = service

  const CONTAINER_SIZE = 400
  const CENTER = CONTAINER_SIZE / 2
  const RADIUS = 145 // Distance from center to tech badges

  // Calculate 5 points in a perfect star/pentagon pattern
  const positions = [
    { angle: -90 },  // Top
    { angle: -18 },  // Top Right
    { angle: 54 },   // Bottom Right
    { angle: 126 },  // Bottom Left
    { angle: 198 }   // Top Left
  ].map((p) => {
    const rad = (p.angle * Math.PI) / 180
    return {
      x: CENTER + RADIUS * Math.cos(rad),
      y: CENTER + RADIUS * Math.sin(rad)
    }
  })

  return (
    <div className="flex items-center justify-center w-full min-h-[450px]">
      <div 
        className="relative scale-[0.75] sm:scale-[0.85] md:scale-100" 
        style={{ width: CONTAINER_SIZE, height: CONTAINER_SIZE }}
      >
        
        {/* Animated Connecting Lines */}
        <svg className="absolute inset-0 z-0 w-full h-full pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.g key={`${active}-lines`}>
              {positions.map((pos, i) => (
                <motion.line
                  key={i}
                  x1={CENTER} y1={CENTER} x2={pos.x} y2={pos.y}
                  stroke={BRAND_ORANGE} 
                  strokeWidth="1.5" 
                  strokeDasharray="4 4"
                  strokeOpacity="0.3"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                />
              ))}
            </motion.g>
          </AnimatePresence>
        </svg>

        {/* Center Main Icon & Glow */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
          <div className="absolute w-[150px] h-[150px] bg-[#F05A28]/15 blur-3xl rounded-full" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.4, type: 'spring', damping: 15 }}
              className="w-28 h-28 rounded-3xl bg-white border-[2.5px] flex items-center justify-center relative z-20 shadow-[0_10px_30px_rgba(240,90,40,0.15)]"
              style={{ borderColor: BRAND_ORANGE }}
            >
              <ServiceIcon size={44} color={BRAND_ORANGE} strokeWidth={1.5} />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.span
              key={active + '-label'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="absolute top-[calc(50%+65px)] text-[12px] font-bold uppercase tracking-[2px] bg-white/90 px-4 py-1 rounded-full whitespace-nowrap z-20"
              style={{ color: BRAND_ORANGE, fontFamily: FONTS.league }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Tech Stack Floating Badges */}
        <AnimatePresence mode="wait">
          {stack.map((itemName, i) => (
            <div 
              key={`${active}-badge-${i}`}
              className="absolute z-20 pointer-events-none"
              style={{ left: positions[i].x, top: positions[i].y }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                exit={{ opacity: 0, scale: 0, x: "-50%", y: "-50%", transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, delay: 0.2 + (i * 0.1), type: 'spring', damping: 15 }}
              >
                {/* Independent Floating Animation for each badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                  className="flex items-center gap-2.5 bg-white px-3.5 py-2.5 rounded-2xl border border-gray-100 shadow-[0_12px_25px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex-shrink-0">
                    {stackIcons[i]}
                  </div>
                  <span 
                    className="text-[11px] font-bold text-gray-700 uppercase tracking-widest whitespace-nowrap"
                    style={{ fontFamily: FONTS.league }}
                  >
                    {itemName}
                  </span>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </AnimatePresence>

      </div>
    </div>
  )
}

// ── Main Services Page ──
export default function Services() {
  const [active, setActive] = useState('web')
  const revealRef = useReveal()
  const current = services.find((s) => s.id === active)

  return (
    <main ref={revealRef} className="overflow-x-hidden bg-white" style={{ fontFamily: FONTS.league }}>

      {/* ── PAGE HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden bg-[#111]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(240,90,40,0.08) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto text-center max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <SectionTag>What We Do</SectionTag>
          </motion.div>

          <motion.h1
            className="mt-4 font-black leading-none text-white uppercase"
            style={{
              fontSize: 'clamp(4rem, 10vw, 9rem)',
              letterSpacing: '-0.01em',
              fontFamily: FONTS.saira,
              fontWeight: 600,
            }}
          >
            {'OUR '.split('').map((c, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.045, ease: 'easeOut' }}
              >
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
            {'SERVICES'.split('').map((c, i) => (
              <motion.span
                key={i}
                style={{ color: BRAND_ORANGE }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 + i * 0.045, ease: 'easeOut' }}
              >
                {c}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="max-w-xl mx-auto mt-4 text-sm leading-relaxed text-gray-400"
          >
            Innovative software solutions designed to transform your business and scale effortlessly.
          </motion.p>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee items={marqueeItems} />

      {/* ── TABS + CONTENT ── */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex justify-center gap-6 pb-6 mb-16 overflow-x-auto border-b border-gray-200 md:gap-10 scrollbar-hide"
          >
            {services.map((s) => {
              const Icon = s.icon
              const isActive = active === s.id
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`flex flex-col items-center gap-2 px-4 py-3 cursor-pointer transition-all duration-300 border-b-2 flex-shrink-0 ${
                    isActive ? 'border-[#F05A28]' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <Icon
                    size={26}
                    className={`transition-colors duration-300 ${isActive ? 'text-[#F05A28]' : 'text-gray-400'}`}
                  />
                  <span
                    className={`text-[12px] font-bold uppercase tracking-widest transition-colors duration-300 ${
                      isActive ? 'text-[#F05A28]' : 'text-gray-500'
                    }`}
                    style={{ fontFamily: FONTS.league }}
                  >
                    {s.label}
                  </span>
                </button>
              )
            })}
          </motion.div>

          {/* Service Content Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bg-white border border-gray-100 rounded-[2rem] p-8 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.03)]"
            >
              <div className="grid items-center grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8">

                {/* Left: Text */}
                <div className="order-2 lg:order-1">
                  <motion.h2
                    key={active + '-title'}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="mb-5 font-black leading-tight text-gray-900 uppercase"
                    style={{
                      fontFamily: FONTS.saira,
                      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                      fontWeight: 800,
                    }}
                  >
                    {current.title}
                  </motion.h2>

                  <motion.p
                    key={active + '-desc'}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="text-gray-500 text-[16px] leading-[1.8] mb-8"
                  >
                    {current.desc}
                  </motion.p>

                  <motion.div
                    key={active + '-features'}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.14 }}
                    className="grid grid-cols-1 gap-4 mb-10 sm:grid-cols-2"
                  >
                    {current.features.map((f, i) => (
                      <motion.div
                        key={f}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.18 + i * 0.07 }}
                        className="flex items-center gap-3 text-[15px] font-medium text-gray-700"
                      >
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: BRAND_ORANGE }} />
                        {f}
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    key={active + '-stack'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    <span
                      className="text-[13px] font-bold uppercase tracking-[2px]"
                      style={{ color: BRAND_ORANGE, fontFamily: FONTS.league }}
                    >
                      Technologies We Use
                    </span>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {current.stack.map((t, i) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.55 + i * 0.06 }}
                          className="px-5 py-2 border border-gray-200 rounded-full text-[13px] font-medium text-gray-600 hover:border-[#F05A28]/40 hover:text-[#F05A28] hover:bg-[#F05A28]/5 transition-all cursor-default"
                          style={{ fontFamily: FONTS.league }}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Right: Orbit Visual */}
                <div className="flex justify-center order-1 lg:order-2 lg:justify-end">
                  <OrbitVisual service={current} active={active} />
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="px-6 py-6 mb-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-[#111] border border-white/5 rounded-[2rem] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="text-center md:text-left">
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-black leading-tight text-white uppercase"
                style={{
                  fontFamily: FONTS.saira,
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                }}
              >
                LET'S TALK ABOUT{' '}
                <span style={{ color: BRAND_ORANGE }}>YOUR IDEA</span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="text-gray-400 text-[15px] mt-2"
              >
                Ready to transform your business with scalable digital solutions?
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Link
                to="/contact"
                className="flex-shrink-0 inline-flex items-center gap-3 text-white px-10 py-5 rounded-full font-bold text-[15px] uppercase tracking-widest hover:bg-[#d94b1e] transition-all duration-300"
                style={{
                  backgroundColor: BRAND_ORANGE,
                  fontFamily: FONTS.league,
                  boxShadow: '0 8px 25px rgba(240,90,40,0.3)',
                }}
              >
                TALK TO US <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}