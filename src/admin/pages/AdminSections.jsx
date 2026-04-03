import { useState } from 'react'
import { useCollection } from '../hooks/useCollection'
import {
  AdminHeader, DataTable, Modal, ConfirmDelete, Field,
  SearchBar, inputCls, textareaCls, selectCls, SubmitBtn, Badge
} from '../components/AdminUI'
import toast from 'react-hot-toast'

// ─── Shared helpers ────────────────────────────────────────
function useCrud(colName) {
  const col = useCollection(colName)
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)

  const openAdd = (empty, setForm) => { setForm(empty); setEditing(null); setModalOpen(true) }
  const openEdit = (row, setForm) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditing(null) }

  const handleSubmit = async (payload) => {
    setSaving(true)
    try {
      if (editing) { await col.update(editing, payload); toast.success('Updated!') }
      else { await col.add(payload); toast.success('Added!') }
      closeModal()
    } catch { toast.error('Something went wrong') }
    setSaving(false)
  }

  const handleDelete = async () => {
    try { await col.remove(deleteTarget.id); toast.success('Deleted!') }
    catch { toast.error('Delete failed') }
    setDeleteTarget(null)
  }

  return { ...col, modalOpen, deleteTarget, editing, saving, openAdd, openEdit, closeModal, handleSubmit, handleDelete, setDeleteTarget }
}

// ════════════════════════════════════════════════════════════
// SERVICES
// ════════════════════════════════════════════════════════════
const svcEmpty = { name: '', icon: '💻', shortDesc: '', description: '', techStack: '', order: '1' }

export function AdminServices() {
  const c = useCrud('services')
  const [form, setForm] = useState(svcEmpty)
  const [search, setSearch] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const filtered = c.data.filter((d) => d.name?.toLowerCase().includes(search.toLowerCase()))

  const cols = [
    { key: 'icon', label: 'Icon', render: (v) => <span className="text-2xl">{v}</span> },
    { key: 'name', label: 'Service Name' },
    { key: 'shortDesc', label: 'Tagline' },
    { key: 'order', label: 'Order' },
  ]

  return (
    <div>
      <AdminHeader title="Services" subtitle="Manage your agency services" onAdd={() => c.openAdd(svcEmpty, setForm)} addLabel="Add Service" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search services..." />
      <DataTable columns={cols} data={filtered} onEdit={(r) => c.openEdit(r, setForm)} onDelete={c.setDeleteTarget} loading={c.loading} />

      <Modal open={c.modalOpen} onClose={c.closeModal} title={c.editing ? 'Edit Service' : 'Add Service'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); c.handleSubmit(form) }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Service Name" required><input className={inputCls} value={form.name} onChange={set('name')} required placeholder="Web Development" /></Field>
            <Field label="Icon (emoji)"><input className={inputCls} value={form.icon} onChange={set('icon')} placeholder="💻" /></Field>
          </div>
          <Field label="Short Tagline"><input className={inputCls} value={form.shortDesc} onChange={set('shortDesc')} placeholder="Fast, scalable web experiences" /></Field>
          <Field label="Full Description"><textarea className={textareaCls} rows={3} value={form.description} onChange={set('description')} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Tech Stack (comma separated)"><input className={inputCls} value={form.techStack} onChange={set('techStack')} placeholder="React, Next.js, Tailwind" /></Field>
            <Field label="Display Order"><input className={inputCls} type="number" value={form.order} onChange={set('order')} /></Field>
          </div>
          <SubmitBtn loading={c.saving} isEdit={!!c.editing} />
        </form>
      </Modal>
      <ConfirmDelete open={!!c.deleteTarget} onClose={() => c.setDeleteTarget(null)} onConfirm={c.handleDelete} itemName={c.deleteTarget?.name} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// TEAM
// ════════════════════════════════════════════════════════════
const teamEmpty = { name: '', role: '', bio: '', email: '', linkedin: '', order: '1' }

export function AdminTeam() {
  const c = useCrud('team')
  const [form, setForm] = useState(teamEmpty)
  const [search, setSearch] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const filtered = c.data.filter((d) =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.role?.toLowerCase().includes(search.toLowerCase())
  )

  const cols = [
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'email', label: 'Email' },
    { key: 'order', label: 'Order' },
  ]

  return (
    <div>
      <AdminHeader title="Team Members" subtitle="Manage your team" onAdd={() => c.openAdd(teamEmpty, setForm)} addLabel="Add Member" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search team..." />
      <DataTable columns={cols} data={filtered} onEdit={(r) => c.openEdit(r, setForm)} onDelete={c.setDeleteTarget} loading={c.loading} />

      <Modal open={c.modalOpen} onClose={c.closeModal} title={c.editing ? 'Edit Member' : 'Add Member'}>
        <form onSubmit={(e) => { e.preventDefault(); c.handleSubmit(form) }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Full Name" required><input className={inputCls} value={form.name} onChange={set('name')} required placeholder="Kasun Perera" /></Field>
            <Field label="Role / Title" required><input className={inputCls} value={form.role} onChange={set('role')} required placeholder="Lead Developer" /></Field>
          </div>
          <Field label="Bio"><textarea className={textareaCls} rows={2} value={form.bio} onChange={set('bio')} placeholder="Short bio..." /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Email"><input className={inputCls} type="email" value={form.email} onChange={set('email')} /></Field>
            <Field label="LinkedIn URL"><input className={inputCls} value={form.linkedin} onChange={set('linkedin')} /></Field>
          </div>
          <Field label="Display Order"><input className={inputCls} type="number" value={form.order} onChange={set('order')} /></Field>
          <SubmitBtn loading={c.saving} isEdit={!!c.editing} />
        </form>
      </Modal>
      <ConfirmDelete open={!!c.deleteTarget} onClose={() => c.setDeleteTarget(null)} onConfirm={c.handleDelete} itemName={c.deleteTarget?.name} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// TESTIMONIALS
// ════════════════════════════════════════════════════════════
const testiEmpty = { author: '', role: '', company: '', text: '', rating: '5', featured: false }

export function AdminTestimonials() {
  const c = useCrud('testimonials')
  const [form, setForm] = useState(testiEmpty)
  const [search, setSearch] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const filtered = c.data.filter((d) =>
    d.author?.toLowerCase().includes(search.toLowerCase()) ||
    d.company?.toLowerCase().includes(search.toLowerCase())
  )

  const cols = [
    { key: 'author', label: 'Author' },
    { key: 'role', label: 'Role' },
    { key: 'company', label: 'Company' },
    { key: 'rating', label: 'Rating', render: (v) => <span className="text-yellow-400">{'★'.repeat(Number(v))}</span> },
    { key: 'featured', label: 'Featured', render: (v) => v ? <Badge color="green">Yes</Badge> : <Badge color="gray">No</Badge> },
  ]

  return (
    <div>
      <AdminHeader title="Testimonials" subtitle="Manage client reviews" onAdd={() => c.openAdd(testiEmpty, setForm)} addLabel="Add Testimonial" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search testimonials..." />
      <DataTable columns={cols} data={filtered} onEdit={(r) => c.openEdit(r, setForm)} onDelete={c.setDeleteTarget} loading={c.loading} />

      <Modal open={c.modalOpen} onClose={c.closeModal} title={c.editing ? 'Edit Testimonial' : 'Add Testimonial'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); c.handleSubmit(form) }} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Author Name" required><input className={inputCls} value={form.author} onChange={set('author')} required placeholder="Kasun Perera" /></Field>
            <Field label="Rating (1-5)">
              <select className={selectCls} value={form.rating} onChange={set('rating')}>
                {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Role"><input className={inputCls} value={form.role} onChange={set('role')} placeholder="CEO" /></Field>
            <Field label="Company"><input className={inputCls} value={form.company} onChange={set('company')} placeholder="TechFlow Inc." /></Field>
          </div>
          <Field label="Testimonial Text" required>
            <textarea className={textareaCls} rows={4} value={form.text} onChange={set('text')} required placeholder="What did the client say..." />
          </Field>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!form.featured} onChange={set('featured')} className="w-4 h-4 accent-[#E85D26]" />
            <span className="text-sm text-gray-300">Show on homepage</span>
          </label>
          <SubmitBtn loading={c.saving} isEdit={!!c.editing} />
        </form>
      </Modal>
      <ConfirmDelete open={!!c.deleteTarget} onClose={() => c.setDeleteTarget(null)} onConfirm={c.handleDelete} itemName={c.deleteTarget?.author} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// CAREERS
// ════════════════════════════════════════════════════════════
const careerEmpty = { title: '', type: 'Full-time', location: 'Remote', department: '', description: '', requirements: '', active: true }
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']

export function AdminCareers() {
  const c = useCrud('careers')
  const [form, setForm] = useState(careerEmpty)
  const [search, setSearch] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const filtered = c.data.filter((d) =>
    d.title?.toLowerCase().includes(search.toLowerCase()) ||
    d.department?.toLowerCase().includes(search.toLowerCase())
  )

  const cols = [
    { key: 'title', label: 'Job Title' },
    { key: 'department', label: 'Department' },
    { key: 'type', label: 'Type', render: (v) => <Badge color="blue">{v}</Badge> },
    { key: 'location', label: 'Location' },
    { key: 'active', label: 'Status', render: (v) => v ? <Badge color="green">Active</Badge> : <Badge color="gray">Closed</Badge> },
  ]

  return (
    <div>
      <AdminHeader title="Careers" subtitle="Manage job listings" onAdd={() => c.openAdd(careerEmpty, setForm)} addLabel="Add Job" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search jobs..." />
      <DataTable columns={cols} data={filtered} onEdit={(r) => c.openEdit(r, setForm)} onDelete={c.setDeleteTarget} loading={c.loading} />

      <Modal open={c.modalOpen} onClose={c.closeModal} title={c.editing ? 'Edit Job' : 'Add Job'} size="lg">
        <form onSubmit={(e) => { e.preventDefault(); c.handleSubmit(form) }} className="space-y-4">
          <Field label="Job Title" required><input className={inputCls} value={form.title} onChange={set('title')} required placeholder="Senior React Developer" /></Field>
          <div className="grid grid-cols-3 gap-4">
            <Field label="Type">
              <select className={selectCls} value={form.type} onChange={set('type')}>
                {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Location"><input className={inputCls} value={form.location} onChange={set('location')} placeholder="Remote / Colombo" /></Field>
            <Field label="Department"><input className={inputCls} value={form.department} onChange={set('department')} placeholder="Engineering" /></Field>
          </div>
          <Field label="Job Description">
            <textarea className={textareaCls} rows={4} value={form.description} onChange={set('description')} placeholder="Role overview and responsibilities..." />
          </Field>
          <Field label="Requirements (one per line)">
            <textarea className={textareaCls} rows={3} value={form.requirements} onChange={set('requirements')} placeholder="3+ years React experience&#10;Strong TypeScript skills" />
          </Field>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!form.active} onChange={set('active')} className="w-4 h-4 accent-[#E85D26]" />
            <span className="text-sm text-gray-300">Listing is active / accepting applications</span>
          </label>
          <SubmitBtn loading={c.saving} isEdit={!!c.editing} />
        </form>
      </Modal>
      <ConfirmDelete open={!!c.deleteTarget} onClose={() => c.setDeleteTarget(null)} onConfirm={c.handleDelete} itemName={c.deleteTarget?.title} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// SUBSCRIBERS
// ════════════════════════════════════════════════════════════
export function AdminSubscribers() {
  const { data, loading, remove } = useCollection('subscribers')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = data.filter((d) => d.email?.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = async () => {
    try { await remove(deleteTarget.id); toast.success('Removed!') }
    catch { toast.error('Failed') }
    setDeleteTarget(null)
  }

  const cols = [
    { key: 'email', label: 'Email Address' },
    { key: 'createdAt', label: 'Subscribed', render: (v) => v?.toDate ? v.toDate().toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <AdminHeader title="Subscribers" subtitle={`${data.length} newsletter subscribers`} />
      <SearchBar value={search} onChange={setSearch} placeholder="Search by email..." />
      <DataTable columns={cols} data={filtered} onDelete={setDeleteTarget} loading={loading} />
      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.email} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// MESSAGES
// ════════════════════════════════════════════════════════════
export function AdminMessages() {
  const { data, loading, update, remove } = useCollection('messages')
  const [selected, setSelected] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = data.filter((d) =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.email?.toLowerCase().includes(search.toLowerCase()) ||
    d.subject?.toLowerCase().includes(search.toLowerCase())
  )

  const markRead = async (msg) => {
    if (!msg.read) await update(msg.id, { read: true })
    setSelected(msg)
  }

  const handleDelete = async () => {
    try { await remove(deleteTarget.id); toast.success('Deleted!') }
    catch { toast.error('Failed') }
    setDeleteTarget(null)
    if (selected?.id === deleteTarget?.id) setSelected(null)
  }

  const cols = [
    { key: 'read', label: '', render: (v) => !v ? <span className="w-2 h-2 rounded-full bg-[#E85D26] inline-block" /> : null },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'subject', label: 'Subject' },
    { key: 'createdAt', label: 'Date', render: (v) => v?.toDate ? v.toDate().toLocaleDateString() : '—' },
  ]

  return (
    <div>
      <AdminHeader title="Messages" subtitle={`${data.filter((d) => !d.read).length} unread messages`} />
      <SearchBar value={search} onChange={setSearch} placeholder="Search messages..." />
      <DataTable
        columns={cols}
        data={filtered}
        onEdit={markRead}
        onDelete={setDeleteTarget}
        loading={loading}
      />

      {/* Message detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Message Detail" size="md">
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-gray-500 uppercase tracking-widest mb-1">From</p><p className="text-white font-medium">{selected.name}</p></div>
              <div><p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</p><a href={`mailto:${selected.email}`} className="text-[#E85D26]">{selected.email}</a></div>
            </div>
            {selected.subject && <div><p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Subject</p><p className="text-white">{selected.subject}</p></div>}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Message</p>
              <div className="bg-[#0A0A0A] border border-white/5 rounded-xl p-4 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{selected.message}</div>
            </div>
            <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your Enquiry'}`}
              className="inline-flex items-center gap-2 bg-[#E85D26] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-[#C44B1A] transition-colors">
              Reply via Email
            </a>
          </div>
        )}
      </Modal>

      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={`message from ${deleteTarget?.name}`} />
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// PAGE CONTENT
// ════════════════════════════════════════════════════════════
import { useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../firebase'

const defaultContent = {
  heroTitle: 'WE BUILD DIGITAL EXPERIENCES.',
  heroSubtitle: 'Strategy, design, and technology fused into work that performs and scales.',
  heroCtaLabel: 'View Our Work',
  aboutTitle: 'BUILT FOR THE DIGITAL AGE',
  aboutDesc: "We're a full-service creative agency helping ambitious brands stand out in a noisy digital world.",
  footerTagline: 'Smart. Scalable. Built for Growth.',
  footerEmail: 'sample@gmail.com',
  footerPhone: '0712345678',
  footerAddress: 'Kurunegala, Sri Lanka',
}

export function AdminContent() {
  const [form, setForm] = useState(defaultContent)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getDoc(doc(db, 'settings', 'content')).then((d) => {
      if (d.exists()) setForm({ ...defaultContent, ...d.data() })
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await setDoc(doc(db, 'settings', 'content'), form)
      toast.success('Page content saved!')
    } catch { toast.error('Save failed') }
    setSaving(false)
  }

  if (loading) return <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-[#E85D26]/30 border-t-[#E85D26] rounded-full animate-spin" /></div>

  return (
    <div>
      <AdminHeader title="Page Content" subtitle="Edit text content across your website" />
      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        {/* Hero */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="font-heading font-bold text-sm text-[#E85D26] uppercase tracking-widest mb-4">Hero Section</h3>
          <div className="space-y-4">
            <Field label="Hero Title"><input className={inputCls} value={form.heroTitle} onChange={set('heroTitle')} /></Field>
            <Field label="Hero Subtitle"><textarea className={textareaCls} rows={2} value={form.heroSubtitle} onChange={set('heroSubtitle')} /></Field>
            <Field label="CTA Button Label"><input className={inputCls} value={form.heroCtaLabel} onChange={set('heroCtaLabel')} /></Field>
          </div>
        </div>

        {/* About */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="font-heading font-bold text-sm text-[#E85D26] uppercase tracking-widest mb-4">About Section</h3>
          <div className="space-y-4">
            <Field label="About Title"><input className={inputCls} value={form.aboutTitle} onChange={set('aboutTitle')} /></Field>
            <Field label="About Description"><textarea className={textareaCls} rows={3} value={form.aboutDesc} onChange={set('aboutDesc')} /></Field>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="font-heading font-bold text-sm text-[#E85D26] uppercase tracking-widest mb-4">Footer / Contact Info</h3>
          <div className="space-y-4">
            <Field label="Tagline"><input className={inputCls} value={form.footerTagline} onChange={set('footerTagline')} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Email"><input className={inputCls} value={form.footerEmail} onChange={set('footerEmail')} /></Field>
              <Field label="Phone"><input className={inputCls} value={form.footerPhone} onChange={set('footerPhone')} /></Field>
            </div>
            <Field label="Address"><input className={inputCls} value={form.footerAddress} onChange={set('footerAddress')} /></Field>
          </div>
        </div>

        <SubmitBtn loading={saving} label="Save All Changes" isEdit />
      </form>
    </div>
  )
}
