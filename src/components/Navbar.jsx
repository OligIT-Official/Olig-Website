import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Logo Import
import logo from '../assets/logo.png'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`pointer-events-auto transition-all duration-500 flex items-center justify-between w-full max-w-[1000px] rounded-full border border-white/10 shadow-2xl ${
            scrolled
              ? 'bg-[#222222]/90 backdrop-blur-lg mt-4 py-2 px-3'
              : 'bg-[#2a2a2a]/80 backdrop-blur-md mt-6 py-2 px-3'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center pl-2 group md:pl-4">
            <img 
              src={logo} 
              alt="Logo" 
              className="object-contain w-auto h-8 transition-transform duration-300 md:h-10 group-hover:scale-105" 
            />
          </Link>

          {/* Desktop Links */}
          <ul className="items-center hidden gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-[11px] font-black tracking-[0.15em] uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="items-center hidden lg:flex">
            <Link
              to="/contact"
              className="bg-white text-black px-7 py-3 rounded-full text-[11px] font-black tracking-widest uppercase hover:bg-gray-200 transition-all duration-300 shadow-md"
            >
              Talk To Us
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="p-2 mr-2 text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-black lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={link.path}
                  className="font-heading text-3xl font-bold uppercase tracking-widest text-white hover:text-[#E85D26] transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <Link
              to="/contact"
              className="px-8 py-3 mt-6 text-lg font-bold tracking-widest text-black uppercase transition-all bg-white rounded-full font-heading hover:bg-gray-200"
            >
              Talk To Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}