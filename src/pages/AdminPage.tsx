import { useMemo, useState } from 'react'
import type { Property } from '../types/property'
import { getApprovedProperties, getPendingProperties, updateApprovedProperties, updatePendingProperties } from '../utils/storage'

export function AdminPage() {
  const [approved, setApproved] = useState<Property[]>(getApprovedProperties())
  const [pending, setPending] = useState<Property[]>(getPendingProperties())

  const stats = useMemo(() => ({
    total: approved.length + pending.length,
    approved: approved.length,
    pending: pending.length,
    featured: approved.filter((p) => p.isFeatured).length,
    buy: approved.filter((p) => p.purpose === 'Buy').length,
    sell: approved.filter((p) => p.purpose === 'Sell').length,
    rent: approved.filter((p) => p.purpose === 'Rent').length,
  }), [approved, pending])

  const approve = (id: string) => {
    const target = pending.find((p) => p.id === id)
    if (!target) return
    const newPending = pending.filter((p) => p.id !== id)
    const newApproved: Property[] = [{ ...target, status: 'approved' as const }, ...approved]
    setPending(newPending); setApproved(newApproved)
    updatePendingProperties(newPending); updateApprovedProperties(newApproved)
  }

  const reject = (id: string) => {
    const next = pending.filter((p) => p.id !== id)
    setPending(next); updatePendingProperties(next)
  }

  const toggle = (id: string, key: 'isMigVerified' | 'isFeatured') => {
    const next = approved.map((p) => p.id === id ? { ...p, [key]: !p[key] } : p)
    setApproved(next); updateApprovedProperties(next)
  }

  const remove = (id: string) => {
    const next = approved.filter((p) => p.id !== id)
    setApproved(next); updateApprovedProperties(next)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <section className="grid gap-3 md:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-mig-card p-4">Total listings: {stats.total}</div>
        <div className="rounded-xl border border-white/10 bg-mig-card p-4">Approved: {stats.approved}</div>
        <div className="rounded-xl border border-white/10 bg-mig-card p-4">Pending: {stats.pending}</div>
        <div className="rounded-xl border border-white/10 bg-mig-card p-4">Featured: {stats.featured}</div>
      </section>
      <p className="text-mig-muted">By purpose - Buy: {stats.buy} | Sell: {stats.sell} | Rent: {stats.rent}</p>

      <section className="rounded-2xl border border-white/10 bg-mig-card p-5">
        <h2 className="text-xl font-semibold">Pending Listings</h2>
        <div className="mt-4 space-y-3">
          {pending.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/10 p-3">
              <p className="font-medium">{p.title}</p>
              <p className="text-sm text-mig-muted">{p.ownerName} | {p.district}</p>
              <div className="mt-2 flex gap-2"><button onClick={() => approve(p.id)} className="rounded-lg bg-mig-green/20 px-3 py-1 text-mig-green">Approve</button><button onClick={() => reject(p.id)} className="rounded-lg bg-red-500/20 px-3 py-1 text-red-300">Reject</button></div>
            </div>
          ))}
          {pending.length === 0 && <p className="text-sm text-mig-muted">No pending listings.</p>}
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-mig-card p-5">
        <h2 className="text-xl font-semibold">Approved Listings</h2>
        <div className="mt-4 space-y-3">
          {approved.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/10 p-3">
              <p className="font-medium">{p.title}</p>
              <p className="text-sm text-mig-muted">{p.ownerName} | {p.district}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button onClick={() => toggle(p.id, 'isMigVerified')} className="rounded-lg border border-white/20 px-3 py-1">Mark MIG Verified</button>
                <button onClick={() => toggle(p.id, 'isFeatured')} className="rounded-lg border border-white/20 px-3 py-1">Mark Featured</button>
                <button onClick={() => remove(p.id)} className="rounded-lg border border-red-400/40 px-3 py-1 text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
