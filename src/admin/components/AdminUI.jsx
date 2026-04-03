import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, Pencil, Plus, Search, AlertTriangle } from 'lucide-react'

// ── Stat Card ──────────────────────────────────────────────
export function StatCard({ label, value, icon: Icon, color = '#E85D26' }) {
  return (
    <div className="bg-[#111] border border-white/5 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500 uppercase tracking-widest">{label}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon size={16} style={{ color }} />
        </div>
      </div>
      <div className="font-heading font-black text-3xl text-white">{value}</div>
    </div>
  )
}

// ── Section Header ─────────────────────────────────────────
export function AdminHeader({ title, subtitle, onAdd, addLabel = 'Add New' }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="font-heading font-black text-2xl text-white uppercase tracking-wide">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 bg-[#E85D26] text-white px-5 py-2.5 rounded-xl font-heading font-bold text-sm uppercase tracking-wider hover:bg-[#C44B1A] transition-colors"
        >
          <Plus size={16} /> {addLabel}
        </button>
      )}
    </div>
  )
}

// ── Search Bar ─────────────────────────────────────────────
export function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative mb-5">
      <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#111] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none focus:border-[#E85D26]/40 transition-colors"
      />
    </div>
  )
}

// ── Data Table ─────────────────────────────────────────────
export function DataTable({ columns, data, onEdit, onDelete, loading }) {
  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-[#E85D26]/30 border-t-[#E85D26] rounded-full animate-spin" />
    </div>
  )
  if (!data.length) return (
    <div className="text-center py-16 text-gray-600">
      <div className="text-5xl mb-3">📭</div>
      <p className="text-sm">No records found</p>
    </div>
  )
  return (
    <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {columns.map((col) => (
                <th key={col.key} className="text-left px-5 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">
                  {col.label}
                </th>
              ))}
              <th className="text-right px-5 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.id} className={`border-b border-white/3 hover:bg-white/2 transition-colors ${i === data.length - 1 ? 'border-0' : ''}`}>
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-4 text-sm text-gray-300 max-w-xs">
                    {col.render ? col.render(row[col.key], row) : (
                      <span className="truncate block">{row[col.key] ?? '—'}</span>
                    )}
                  </td>
                ))}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    {onEdit && (
                      <button onClick={() => onEdit(row)} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#E85D26]/15 hover:text-[#E85D26] flex items-center justify-center text-gray-500 transition-all">
                        <Pencil size={14} />
                      </button>
                    )}
                    {onDelete && (
                      <button onClick={() => onDelete(row)} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/15 hover:text-red-400 flex items-center justify-center text-gray-500 transition-all">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Modal ──────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, size = 'md' }) {
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-3xl' }
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`relative w-full ${widths[size]} bg-[#111] border border-white/8 rounded-2xl shadow-2xl max-h-[90vh] flex flex-col`}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 flex-shrink-0">
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">{title}</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                <X size={16} />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ── Confirm Delete Dialog ──────────────────────────────────
export function ConfirmDelete({ open, onClose, onConfirm, itemName }) {
  return (
    <Modal open={open} onClose={onClose} title="Confirm Delete" size="sm">
      <div className="text-center">
        <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={24} className="text-red-400" />
        </div>
        <p className="text-gray-300 mb-1">Are you sure you want to delete</p>
        <p className="font-bold text-white mb-6">"{itemName}"?</p>
        <p className="text-xs text-gray-600 mb-6">This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-white hover:border-white/20 transition-all">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-colors">
            Delete
          </button>
        </div>
      </div>
    </Modal>
  )
}

// ── Form Field ─────────────────────────────────────────────
export function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 uppercase tracking-widest mb-1.5">
        {label} {required && <span className="text-[#E85D26]">*</span>}
      </label>
      {children}
    </div>
  )
}

export const inputCls = "w-full bg-[#0A0A0A] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-[#E85D26]/50 transition-colors"
export const selectCls = "w-full bg-[#0A0A0A] border border-white/8 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E85D26]/50 transition-colors"
export const textareaCls = "w-full bg-[#0A0A0A] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-[#E85D26]/50 transition-colors resize-none"

// ── Submit Button ──────────────────────────────────────────
export function SubmitBtn({ loading, label = 'Save', editLabel = 'Update', isEdit }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full bg-[#E85D26] text-white py-3.5 rounded-xl font-heading font-bold text-sm uppercase tracking-widest hover:bg-[#C44B1A] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
    >
      {loading ? (
        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
      ) : isEdit ? editLabel : label}
    </button>
  )
}

// ── Badge ──────────────────────────────────────────────────
export function Badge({ children, color = 'orange' }) {
  const colors = {
    orange: 'bg-[#E85D26]/15 text-[#E85D26] border-[#E85D26]/20',
    green: 'bg-green-500/15 text-green-400 border-green-500/20',
    red: 'bg-red-500/15 text-red-400 border-red-500/20',
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    gray: 'bg-white/5 text-gray-400 border-white/10',
  }
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${colors[color]}`}>
      {children}
    </span>
  )
}
