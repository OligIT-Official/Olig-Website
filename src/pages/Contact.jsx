import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionTag from '../components/SectionTag'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sending, setSending] = useState(false)
  const set = k => e => setForm(f => ({...f, [k]: e.target.value}))

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    try {
      await addDoc(collection(db, 'messages'), { ...form, read: false, createdAt: serverTimestamp() })
      toast.success('Message sent! We\'ll get back to you soon.')
      setForm({ name:'', email:'', subject:'', message:'' })
    } catch { toast.error('Failed to send. Please try again.') }
    setSending(false)
  }

  const ic = "w-full bg-[#111] border border-white/8 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none focus:border-[#E85D26]/50 transition-colors"

  return (
    <main>
      <section className="relative pt-36 pb-16 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionTag>Get In Touch</SectionTag>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.1}}
            className="font-heading font-black leading-none mt-4"
            style={{fontSize:'clamp(3.5rem,8vw,8rem)',letterSpacing:'-0.03em'}}>
            LET'S <span className="text-[#E85D26]">TALK</span>
          </motion.h1>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-heading font-black text-3xl text-white uppercase mb-3">Tell Us About<br/><span className="text-[#E85D26]">Your Project</span></h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-10">Ready to build something great? Fill in the form and we'll get back to you within 24 hours.</p>
            <div className="space-y-5">
              {[{Icon:Mail,label:'Email',val:'sample@gmail.com'},{Icon:Phone,label:'Phone',val:'0712345678'},{Icon:MapPin,label:'Location',val:'Kurunegala, Sri Lanka'}].map(({Icon,label,val}) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#E85D26]/10 border border-[#E85D26]/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[#E85D26]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 uppercase tracking-widest">{label}</div>
                    <div className="text-white font-medium text-sm">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">Name *</label><input className={ic} value={form.name} onChange={set('name')} required placeholder="Your name" /></div>
              <div><label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">Email *</label><input className={ic} type="email" value={form.email} onChange={set('email')} required placeholder="your@email.com" /></div>
            </div>
            <div><label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">Subject</label><input className={ic} value={form.subject} onChange={set('subject')} placeholder="Project inquiry" /></div>
            <div><label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">Message *</label><textarea className={ic} rows={6} value={form.message} onChange={set('message')} required placeholder="Tell us about your project..." style={{resize:'none'}} /></div>
            <button type="submit" disabled={sending}
              className="w-full flex items-center justify-center gap-2 bg-[#E85D26] text-white py-4 rounded-xl font-heading font-bold text-sm uppercase tracking-widest hover:bg-[#C44B1A] transition-colors disabled:opacity-60">
              {sending ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Sending...</> : <><Send size={16}/>Send Message</>}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
