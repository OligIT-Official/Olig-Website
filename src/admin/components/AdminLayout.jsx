import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FolderKanban, Settings, Users, Star,
  Briefcase, Mail, FileText, MessageSquare, ChevronLeft,
  LogOut, Menu, X, Bell
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'Projects', icon: FolderKanban, path: '/admin/projects' },
  { label: 'Services', icon: Settings, path: '/admin/services' },
  { label: 'Team', icon: Users, path: '/admin/team' },
  { label: 'Testimonials', icon: Star, path: '/admin/testimonials' },
  { label: 'Careers', icon: Briefcase, path: '/admin/careers' },
  { label: 'Subscribers', icon: Mail, path: '/admin/subscribers' },
  { label: 'Messages', icon: MessageSquare, path: '/admin/messages' },
  { label: 'Page Content', icon: FileText, path: '/admin/content' },
]

function NavItem({ item, collapsed, onClick }) {
  const location = useLocation()
  const active = location.pathname === item.path
  const Icon = item.icon

  return (
    <Link
      to={item.path}
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
        active
          ? 'bg-[#E85D26] text-white'
          : 'text-gray-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={18} className="flex-shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {collapsed && (
        <div className="absolute left-full ml-3 px-2 py-1 bg-[#1A1A1A] border border-white/10 rounded-lg text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
          {item.label}
        </div>
      )}
    </Link>
  )
}

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const currentPage = navItems.find((n) => n.pathname === location.pathname)?.label
    || navItems.find((n) => location.pathname.startsWith(n.path))?.label
    || 'Dashboard'

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  const Sidebar = ({ onClose }) => (
    <div className={`flex flex-col h-full bg-[#0E0E0E] border-r border-white/5 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
      {/* Logo */}
      <div className={`flex items-center justify-between p-4 border-b border-white/5 ${collapsed ? 'px-3' : ''}`}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#E85D26] flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="8" width="3" height="9" fill="white" rx="1"/>
                <rect x="8.5" y="4" width="3" height="13" fill="white" rx="1"/>
                <rect x="14" y="11" width="3" height="6" fill="white" rx="1"/>
              </svg>
            </div>
            <span className="font-heading font-black text-white text-base">Admin<span className="text-[#E85D26]">.</span></span>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-[#E85D26] flex items-center justify-center mx-auto">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="8" width="3" height="9" fill="white" rx="1"/>
              <rect x="8.5" y="4" width="3" height="13" fill="white" rx="1"/>
              <rect x="14" y="11" width="3" height="6" fill="white" rx="1"/>
            </svg>
          </div>
        )}
        {!collapsed && (
          <button onClick={() => { setCollapsed(true); onClose?.() }} className="text-gray-600 hover:text-white transition-colors hidden lg:flex">
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem key={item.path} item={item} collapsed={collapsed} onClick={onClose} />
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/5 space-y-1">
        {!collapsed && (
          <div className="px-3 py-3 mb-2">
            <div className="text-xs text-gray-500 mb-0.5">Logged in as</div>
            <div className="text-sm font-medium text-white">admin</div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:text-red-400 hover:bg-red-500/8 transition-all duration-200"
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-[#080808] text-white overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col flex-shrink-0 relative">
        <Sidebar />
        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="absolute -right-3 top-6 w-6 h-6 bg-[#1A1A1A] border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-white z-10"
          >
            <ChevronLeft size={12} className="rotate-180" />
          </button>
        )}
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
            >
              <Sidebar onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0A0A0A] flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-gray-500 hover:text-white transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
              {currentPage}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="text-xs text-gray-500 border border-white/8 px-3 py-1.5 rounded-full hover:text-white hover:border-white/20 transition-all"
            >
              View Site →
            </Link>
            <div className="w-8 h-8 rounded-full bg-[#E85D26] flex items-center justify-center font-heading font-bold text-sm">
              A
            </div>
          </div>
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
