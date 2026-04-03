import { useState } from 'react'
import { useCollection } from '../hooks/useCollection'
import { AdminHeader, DataTable, Modal, ConfirmDelete, Field, SearchBar, inputCls, textareaCls, selectCls, SubmitBtn, Badge } from '../components/AdminUI'
import toast from 'react-hot-toast'

const CATS = ['Web', 'Mobile', 'UI/UX', 'Branding', 'Desktop', 'SEO']
const empty = { title: '', category: 'Web', description: '', techStack: '', liveUrl: '', year: new Date().getFullYear().toString(), featured: false }

export default function AdminProjects() {
  const { data, loading, add, update, remove } = useCollection('projects')
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = data.filter((d) =>
    d.title?.toLowerCase().includes(search.toLowerCase()) ||
    d.category?.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setForm(empty); setEditing(null); setModalOpen(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditing(null) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { ...form, featured: !!form.featured }
      if (editing) { await update(editing, payload); toast.success('Project updated!') }
      else { await add(payload); toast.success('Project added!') }
      closeModal()
    } catch { toast.error('Something went wrong') }
    setSaving(false)
  }

  const handleDelete = async () => {
    try { await remove(deleteTarget.id); toast.success('Deleted!') }
    catch { toast.error('Delete failed') }
    setDeleteTarget(null)
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const cols = [
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category', render: (v) => <Badge color="orange">{v}</Badge> },
    { key: 'year', label: 'Year' },
    { key: 'featured', label: 'Featured', render: (v) => v ? <Badge color="green">Yes</Badge> : <Badge color="gray">No</Badge> },
    { key: 'liveUrl', label: 'Live URL', render: (v) => v ? <a href={v} target="_blank" rel="noreferrer" className="text-[#E85D26] hover:underline text-xs truncate block max-w-[120px]">{v}</a> : '—' },
  ]

  return (
    <div>
      <AdminHeader title="Projects" subtitle="Manage your portfolio projects" onAdd={openAdd} addLabel="Add Project" />
      <SearchBar value={search} onChange={setSearch} placeholder="Search projects..." />
      <DataTable columns={cols} data={filtered} onEdit={openEdit} onDelete={setDeleteTarget} loading={loading} />

      {/* Form Modal */}
      <Modal open={modalOpen} onClose={closeModal} title={editing ? 'Edit Project' : 'Add Project'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Project Title" required>
              <input className={inputCls} value={form.title} onChange={set('title')} required placeholder="ShopNest E-Commerce" />
            </Field>
            <Field label="Category">
              <select className={selectCls} value={form.category} onChange={set('category')}>
                {CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Description">
            <textarea className={textareaCls} rows={3} value={form.description} onChange={set('description')} placeholder="Brief description of the project..." />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Tech Stack (comma separated)">
              <input className={inputCls} value={form.techStack} onChange={set('techStack')} placeholder="React, Node.js, Tailwind" />
            </Field>
            <Field label="Year">
              <input className={inputCls} value={form.year} onChange={set('year')} placeholder="2024" />
            </Field>
          </div>
          <Field label="Live URL">
            <input className={inputCls} value={form.liveUrl} onChange={set('liveUrl')} placeholder="https://project.com" />
          </Field>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!form.featured} onChange={set('featured')} className="w-4 h-4 accent-[#E85D26]" />
            <span className="text-sm text-gray-300">Feature this project on homepage</span>
          </label>
          <SubmitBtn loading={saving} isEdit={!!editing} />
        </form>
      </Modal>

      <ConfirmDelete open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.title} />
    </div>
  )
}
