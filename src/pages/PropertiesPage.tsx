import { useMemo, useState } from 'react'
import { PropertyCard } from '../components/PropertyCard'
import { nepalDistricts } from '../data/districts'
import type { PropertyPurpose, PropertyType } from '../types/property'
import { getApprovedProperties } from '../utils/storage'

const propertyTypes: PropertyType[] = ['Jagga (Land)', 'House', 'Apartment', 'Commercial', 'Office', 'Room', 'Others']

export function PropertiesPage() {
  const [keyword, setKeyword] = useState('')
  const [purpose, setPurpose] = useState<PropertyPurpose | ''>('')
  const [type, setType] = useState<PropertyType | ''>('')
  const [district, setDistrict] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [featuredOnly, setFeaturedOnly] = useState(false)
  const properties = getApprovedProperties()

  const filtered = useMemo(() => properties.filter((p) => {
    const text = `${p.title} ${p.localArea ?? ''} ${p.district} ${p.propertyType} ${p.shortDescription}`.toLowerCase()
    return text.includes(keyword.toLowerCase())
      && (!purpose || p.purpose === purpose)
      && (!type || p.propertyType === type)
      && (!district || p.district === district)
      && (!min || p.price >= Number(min))
      && (!max || p.price <= Number(max))
      && (!featuredOnly || p.isFeatured)
  }), [keyword, purpose, type, district, min, max, featuredOnly, properties])

  const featured = filtered.filter((p) => p.isFeatured)

  return (
    <div className="space-y-6">
      <header><h1 className="text-3xl font-bold">MIG Property Directory</h1><p className="text-mig-muted">Trusted property listings inside the MIG community.</p></header>
      <section className="grid gap-3 rounded-2xl border border-white/10 bg-mig-card p-4 md:grid-cols-4">
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Search keyword..." className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <select value={purpose} onChange={(e) => setPurpose(e.target.value as PropertyPurpose | '')} className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option value="">Purpose</option><option>Buy</option><option>Sell</option><option>Rent</option></select>
        <select value={type} onChange={(e) => setType(e.target.value as PropertyType | '')} className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option value="">Type</option>{propertyTypes.map((t) => <option key={t}>{t}</option>)}</select>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option value="">District</option>{nepalDistricts.map((d) => <option key={d}>{d}</option>)}</select>
        <input value={min} onChange={(e) => setMin(e.target.value)} placeholder="Min price" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input value={max} onChange={(e) => setMax(e.target.value)} placeholder="Max price" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <label className="flex items-center gap-2 text-sm text-mig-muted"><input type="checkbox" checked={featuredOnly} onChange={(e) => setFeaturedOnly(e.target.checked)} /> Featured only</label>
      </section>
      <section className="flex flex-wrap gap-2">{propertyTypes.map((t) => <button key={t} onClick={() => setType((prev) => (prev === t ? '' : t))} className={`rounded-full border px-3 py-1 text-sm ${type === t ? 'border-mig-gold text-mig-gold' : 'border-white/20 text-mig-muted'}`}>{t}</button>)}</section>
      <section className="space-y-3"><h2 className="text-xl font-semibold">Featured Properties</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{featured.slice(0, 6).map((property) => <PropertyCard key={property.id} property={property} />)}</div></section>
      <section className="space-y-3"><h2 className="text-xl font-semibold">All Listings</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map((property) => <PropertyCard key={property.id} property={property} />)}</div></section>
    </div>
  )
}
