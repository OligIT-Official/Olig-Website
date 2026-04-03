import { FolderKanban, Settings, Users, Star, Briefcase, Mail, MessageSquare, FileText, TrendingUp, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCollection } from '../hooks/useCollection'
import { StatCard } from '../components/AdminUI'

const sections = [
  { label: 'Projects', icon: FolderKanban, path: '/admin/projects', col: 'projects', color: '#E85D26' },
  { label: 'Services', icon: Settings, path: '/admin/services', col: 'services', color: '#3B82F6' },
  { label: 'Team Members', icon: Users, path: '/admin/team', col: 'team', color: '#10B981' },
  { label: 'Testimonials', icon: Star, path: '/admin/testimonials', col: 'testimonials', color: '#F59E0B' },
  { label: 'Job Listings', icon: Briefcase, path: '/admin/careers', col: 'careers', color: '#8B5CF6' },
  { label: 'Subscribers', icon: Mail, path: '/admin/subscribers', col: 'subscribers', color: '#06B6D4' },
  { label: 'Messages', icon: MessageSquare, path: '/admin/messages', col: 'messages', color: '#EF4444' },
  { label: 'Page Content', icon: FileText, path: '/admin/content', col: 'content', color: '#EC4899' },
]

function SectionStat({ section }) {
  const { data, loading } = useCollection(section.col)
  const Icon = section.icon
  return (
    <Link
      to={section.path}
      className="bg-[#111] border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:-translate-y-1 transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${section.color}18` }}>
          <Icon size={20} style={{ color: section.color }} />
        </div>
        <ArrowRight size={16} className="text-gray-700 group-hover:text-gray-400 group-hover:translate-x-1 transition-all" />
      </div>
      <div className="font-heading font-black text-3xl text-white mb-1">
        {loading ? <span className="w-8 h-6 bg-white/5 rounded animate-pulse inline-block" /> : data.length}
      </div>
      <div className="text-xs text-gray-500 uppercase tracking-widest">{section.label}</div>
    </Link>
  )
}

export default function Dashboard() {
  const { data: messages } = useCollection('messages')
  const unread = messages.filter((m) => !m.read).length

  return (
    <div>
      {/* Welcome */}
      <div className="mb-8">
        <h2 className="font-heading font-black text-3xl text-white uppercase tracking-wide">
          Welcome back, <span className="text-[#E85D26]">Admin</span> 👋
        </h2>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your agency.</p>
      </div>

      {/* Alert if unread messages */}
      {unread > 0 && (
        <Link to="/admin/messages" className="flex items-center gap-3 bg-[#E85D26]/10 border border-[#E85D26]/20 rounded-2xl px-5 py-4 mb-6 hover:bg-[#E85D26]/15 transition-colors">
          <MessageSquare size={18} className="text-[#E85D26]" />
          <span className="text-sm text-white">You have <strong className="text-[#E85D26]">{unread} unread message{unread > 1 ? 's' : ''}</strong> from visitors.</span>
          <ArrowRight size={14} className="text-[#E85D26] ml-auto" />
        </Link>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sections.map((s) => <SectionStat key={s.col} section={s} />)}
      </div>

      {/* Quick actions */}
      <div className="mt-8 bg-[#111] border border-white/5 rounded-2xl p-6">
        <h3 className="font-heading font-bold text-sm text-gray-400 uppercase tracking-widest mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { label: '+ New Project', path: '/admin/projects' },
            { label: '+ New Job Listing', path: '/admin/careers' },
            { label: '+ Team Member', path: '/admin/team' },
            { label: 'View Messages', path: '/admin/messages' },
          ].map((a) => (
            <Link
              key={a.path}
              to={a.path}
              className="px-4 py-2 bg-white/5 border border-white/8 rounded-xl text-sm text-gray-300 hover:text-white hover:border-[#E85D26]/30 hover:bg-[#E85D26]/8 transition-all"
            >
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
