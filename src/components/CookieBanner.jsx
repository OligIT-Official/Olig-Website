import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookies-accepted')
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookies-accepted', 'true')
    setVisible(false)
  }

  const decline = () => {
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-xl"
        >
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-2xl">
            <div className="flex-1">
              <p className="text-sm text-gray-300 leading-relaxed">
                We use cookies to enhance your experience. By continuing, you agree to our{' '}
                <Link to="/cookie-policy" className="text-[#E85D26] underline hover:no-underline" onClick={decline}>
                  Cookie Policy
                </Link>.
              </p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={decline}
                className="px-4 py-2 text-xs text-gray-400 border border-white/10 rounded-full hover:border-white/30 transition-colors"
              >
                Decline
              </button>
              <button
                onClick={accept}
                className="px-5 py-2 text-xs font-bold bg-[#E85D26] text-white rounded-full hover:bg-[#C44B1A] transition-colors"
              >
                Accept
              </button>
            </div>
            <button onClick={decline} className="absolute top-3 right-3 text-gray-600 hover:text-white">
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
