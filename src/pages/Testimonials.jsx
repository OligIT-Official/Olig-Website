import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationFrame, useMotionValue, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const FONTS = {
  saira: "'Saira Extra Condensed', sans-serif",
  league: "'League Spartan', sans-serif",
  k2d: "'K2D', sans-serif",
};

const BRAND_ORANGE = '#F05A28';

const testimonials = [
  { name: 'John Doe', role: 'Director', company: 'ABCD Company', rating: 5,
    text: 'A bold, dark-themed website for a next generation social music platform that A bold, dark-themed website for a next generation social music platform that connects.' },
  { name: 'Sara Reyes', role: 'Marketing Dir.', company: 'Luminary', rating: 5,
    text: 'A bold, dark-themed website for a next generation social music platform that connects. A bold, dark-themed website for a next generation social music platform that connects. The results exceeded every expectation.' },
  { name: 'Amir Karimi', role: 'CEO', company: 'TechFlow Inc.', rating: 5,
    text: 'A bold, dark-themed website for a next generation social music platform that A bold, dark-themed website for a next generation social music platform that connects.' },
  { name: 'Priya Nair', role: 'CTO', company: 'DataSpark', rating: 5,
    text: 'A bold, dark-themed website for a next generation social music platform that connects. A bold, dark-themed website for a next generation social music platform that connects. A bold, dark-themed website for a next generation social music platform that connects.' },
];

const leftCards = [...testimonials].filter((_, i) => i % 2 === 0);
const rightCards = [...testimonials].filter((_, i) => i % 2 !== 0);

// ── Stars ──────────────────────────────────────────────────
function Stars({ count = 5, size = 16 }) {
  return (
    <div className="flex gap-1">
      {Array(count).fill(0).map((_, i) => (
        <Star key={i} size={size} className="fill-[#F05A28] text-[#F05A28]" />
      ))}
    </div>
  );
}

// ── Testimonial Card ───────────────────────────────────────
function TestiCard({ t, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.06 }}
      whileHover={{ y: -5, transition: { duration: 0.25, ease: 'easeOut' } }}
      className={`rounded-[24px] p-8 w-full ${
        t.highlight
          ? 'bg-[#1C1C1C] border-transparent'
          : 'bg-white border border-gray-200'
      }`}
    >
      <p
        className={`text-[15px] leading-[1.8] mb-8 font-light ${
          t.highlight ? 'text-gray-300' : 'text-gray-600'
        }`}
        style={{ fontFamily: FONTS.league }}
      >
        {t.text}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-4">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{
              backgroundColor: t.highlight ? BRAND_ORANGE : '#111',
              color: 'white',
              fontFamily: FONTS.league,
            }}
          >
            {t.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <div
              className={`font-bold text-[17px] leading-tight mb-0.5 ${
                t.highlight ? 'text-white' : 'text-gray-900'
              }`}
              style={{ fontFamily: FONTS.league }}
            >
              {t.name}
            </div>
            <div
              className="text-[12px] text-gray-500 tracking-wide"
              style={{ fontFamily: FONTS.league }}
            >
              {t.role} - {t.company}
            </div>
          </div>
        </div>
        <Stars count={t.rating} size={14} />
      </div>
    </motion.div>
  );
}

// ── Auto-scroll Column ─────────────────────────────────────
function AutoScrollColumn({ cards, direction = 'up', speed = 0.4, maxHeight = 600, startWithDark = false }) {
  const y = useMotionValue(0);
  const columnRef = useRef(null);
  const [columnHeight, setColumnHeight] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (columnRef.current) {
        setColumnHeight(columnRef.current.scrollHeight / 2);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 500);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (direction === 'down' && columnHeight > 0) {
      y.set(-columnHeight);
    }
  }, [columnHeight, direction, y]);

  useAnimationFrame((_, delta) => {
    if (columnHeight === 0 || isHovered) return;
    const moveBy = (speed * delta) / 16;

    if (direction === 'up') {
      const next = y.get() - moveBy;
      y.set(next <= -columnHeight ? 0 : next);
    } else {
      const next = y.get() + moveBy;
      y.set(next >= 0 ? -columnHeight : next);
    }
  });

  const doubled = [...cards, ...cards];

  return (
    <div
      className="overflow-hidden rounded-3xl"
      style={{ maxHeight }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div ref={columnRef} style={{ y }} className="flex flex-col gap-6 pb-6">
        {doubled.map((t, i) => {
          const isEven = i % 2 === 0;
          const shouldHighlight = startWithDark ? isEven : !isEven;
          return (
            <motion.div
              key={`${i}-${t.name}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: (i % 4) * 0.08 }}
            >
              <TestiCard t={{ ...t, highlight: shouldHighlight }} index={i % 4} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────
function StatCard({ children, className = '', delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: delay * 2 },
      }}
      whileHover={{ scale: 1.05, zIndex: 20, transition: { duration: 0.2 } }}
      className={`absolute rounded-[32px] flex flex-col justify-center shadow-sm ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Main ───────────────────────────────────────────────────
export default function Testimonials() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="bg-[#111] overflow-x-hidden" style={{ fontFamily: FONTS.league }}>

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-24 px-6 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(240,90,40,0.1) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Letter-by-letter stagger animation */}
          <motion.h1
            className="text-white uppercase leading-none mb-6"
            style={{
              fontFamily: FONTS.saira,
              fontSize: 'clamp(5rem, 15vw, 12rem)',
              letterSpacing: '0.02em',
              fontWeight: 600,
            }}
          >
            {'TESTIMON'.split('').map((c, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.045, ease: 'easeOut' }}
              >
                {c}
              </motion.span>
            ))}
            {'IAL'.split('').map((c, i) => (
              <motion.span
                key={i}
                style={{ color: BRAND_ORANGE }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.46 + i * 0.045, ease: 'easeOut' }}
              >
                {c}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="text-gray-400 text-lg leading-relaxed max-w-lg mx-auto mb-10 font-light"
          >
            A bold, dark-themed website for a next-generation social music platform that connects
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05, backgroundColor: '#d94b1e' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-colors"
            style={{ backgroundColor: BRAND_ORANGE, fontFamily: FONTS.league }}
          >
            Add A Review
          </motion.button>
        </div>
      </section>

      {/* ── VALUABLE FEEDBACKS ── */}
      <section className="py-28 px-6 bg-white rounded-t-[40px]">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Text */}
          <div className="max-w-md">
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col leading-[0.85] mb-6 uppercase"
              style={{ fontFamily: FONTS.saira, fontWeight: 800 }}
            >
              <span className="text-[clamp(3.5rem,6vw,5.5rem)] lowercase" style={{ color: BRAND_ORANGE }}>
                valuable
              </span>
              <span className="text-[clamp(4rem,7vw,6.5rem)] text-gray-900">Feedbacks</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-gray-500 text-[16px] leading-relaxed max-w-[320px]"
            >
              A bold, dark-themed website for a next-generation social music platform that connects
            </motion.p>
          </div>

          {/* Right Stats Puzzle */}
          <div className="relative w-full aspect-square max-w-[440px] mx-auto lg:ml-auto">

            <StatCard
              delay={0}
              className="p-7 text-white"
              style={{ width: '45%', height: '45%', top: 0, left: 0, backgroundColor: BRAND_ORANGE, zIndex: 2 }}
            >
              <div className="font-bold leading-none mb-2" style={{ fontFamily: FONTS.k2d, fontSize: '3.5rem' }}>5★</div>
              <div className="text-white/90 text-xs font-bold uppercase tracking-wider leading-tight w-20">Average Rating</div>
            </StatCard>

            <StatCard
              delay={0.1}
              className="bg-white border border-gray-200 p-7 items-end text-right"
              style={{ width: '48%', height: '40%', top: '5%', right: 0, zIndex: 1 }}
            >
              <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1 w-20">Happy Clients</div>
              <div className="font-bold text-gray-900 leading-none" style={{ fontFamily: FONTS.k2d, fontSize: '4rem' }}>7+</div>
            </StatCard>

            <StatCard
              delay={0.2}
              className="bg-white border border-gray-200 p-7 justify-end"
              style={{ width: '48%', height: '45%', bottom: '5%', left: 0, zIndex: 1 }}
            >
              <div className="font-bold text-gray-900 leading-none mb-2" style={{ fontFamily: FONTS.k2d, fontSize: '3.5rem' }}>99%</div>
              <div className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-tight w-24">Client Satisfaction</div>
            </StatCard>

            <StatCard
              delay={0.3}
              className="p-7 text-white items-end text-right justify-end"
              style={{ width: '45%', height: '45%', bottom: 0, right: 0, backgroundColor: BRAND_ORANGE, zIndex: 2 }}
            >
              <div className="font-bold leading-none mb-2" style={{ fontFamily: FONTS.k2d, fontSize: '3.5rem' }}>6+</div>
              <div className="text-white/90 text-xs font-bold uppercase tracking-wider leading-tight w-20">Projects Delivered</div>
            </StatCard>

            <StatCard
              delay={0.4}
              className="flex items-center justify-center ring-[12px] ring-white"
              style={{
                width: '32%', height: '32%',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                backgroundColor: '#111',
                zIndex: 10,
              }}
            >
              <div className="relative w-12 h-12">
                <div className="absolute bottom-0 left-0 w-3 h-8 rounded-full" style={{ backgroundColor: BRAND_ORANGE }} />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-12 rounded-full" style={{ backgroundColor: BRAND_ORANGE }} />
                <div className="absolute bottom-0 right-0 w-3 h-5 rounded-full" style={{ backgroundColor: BRAND_ORANGE }} />
              </div>
            </StatCard>
          </div>
        </div>
      </section>

      {/* ── WHAT PEOPLES SAY ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1100px] mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="text-center mb-16"
          >
            <h2
              className="uppercase leading-none text-gray-900 mb-6"
              style={{ fontFamily: FONTS.saira, fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 800 }}
            >
              What <span style={{ color: BRAND_ORANGE }}>peoples</span> say
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-gray-500 text-[16px] max-w-md mx-auto leading-relaxed mb-10"
            >
              A bold, dark-themed website for a next-generation social music platform that connects
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase"
              style={{ backgroundColor: BRAND_ORANGE }}
            >
              Subscribe <ArrowRight size={18} />
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">

            {/* Left Column */}
            <div className="flex flex-col gap-10">
              <div className="h-[550px]">
                <AutoScrollColumn
                  cards={leftCards}
                  direction="up"
                  speed={0.3}
                  maxHeight={550}
                  startWithDark={false}
                />
              </div>

              {/* Story Block */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="text-center bg-gray-50 border border-gray-100 p-10 rounded-[32px]"
              >
                <h3
                  className="uppercase leading-none mb-4"
                  style={{ fontFamily: FONTS.saira, fontSize: '2.5rem', fontWeight: 700 }}
                >
                  <span className="text-gray-900 block mb-1">We build our story</span>
                  <span style={{ color: BRAND_ORANGE }} className="block">with client satisfaction</span>
                </h3>

                <div className="flex items-center justify-center gap-3 mb-6">
                  <Stars count={5} size={18} />
                  <span className="text-gray-900 text-sm font-bold mt-0.5">4.9/5.0</span>
                </div>

                <div className="flex items-center justify-center mb-8">
                  {['JD', 'SR', 'AK', 'JI'].map((init, i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full border-4 border-white flex items-center justify-center font-bold text-sm text-white shadow-sm"
                      style={{
                        backgroundColor: i % 2 === 0 ? '#111' : BRAND_ORANGE,
                        marginLeft: i === 0 ? 0 : -16,
                        zIndex: 10 - i,
                        position: 'relative',
                      }}
                    >
                      {init}
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-widest uppercase"
                  style={{ backgroundColor: BRAND_ORANGE }}
                >
                  Subscribe <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="h-[850px] pt-12 md:pt-0">
              <AutoScrollColumn
                cards={rightCards}
                direction="down"
                speed={0.3}
                maxHeight={850}
                startWithDark={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ADD REVIEW MODAL ── */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-lg bg-[#1A1A1A] rounded-[32px] p-10 shadow-2xl border border-white/5"
            >
              <h3
                className="uppercase text-white mb-8 text-center"
                style={{ fontFamily: FONTS.saira, fontSize: '2.5rem', fontWeight: 800 }}
              >
                Add A <span style={{ color: BRAND_ORANGE }}>Review</span>
              </h3>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Name</label>
                    <input
                      className="w-full bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-[#F05A28]"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Role</label>
                    <input
                      className="w-full bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-[#F05A28]"
                      placeholder="Director"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Your Review</label>
                  <textarea
                    rows={4}
                    className="w-full bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-[#F05A28] resize-none"
                    placeholder="Share your experience..."
                  />
                </div>
                <div className="pt-4 flex gap-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-4 border border-white/10 rounded-full text-sm font-bold text-white hover:bg-white/5 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-4 text-white rounded-full font-bold text-sm uppercase tracking-widest transition-colors"
                    style={{ backgroundColor: BRAND_ORANGE }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}