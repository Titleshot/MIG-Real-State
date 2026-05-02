import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { nepalDistricts } from '../data/districts'
import type { AreaUnit, Property, PropertyPurpose, PropertyType } from '../types/property'
import { submitPendingProperty } from '../utils/storage'

export function PostPropertyPage() {
  const navigate = useNavigate()
  const [success, setSuccess] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const listing: Property = {
      id: crypto.randomUUID(),
      ownerName: String(form.get('fullName') ?? ''),
      migMemberId: String(form.get('memberId') ?? ''),
      title: String(form.get('title') ?? ''),
      purpose: String(form.get('purpose') ?? 'Sell') as PropertyPurpose,
      propertyType: String(form.get('propertyType') ?? 'House') as PropertyType,
      district: String(form.get('district') ?? ''),
      localArea: String(form.get('localArea') ?? ''),
      price: Number(form.get('price') ?? 0),
      areaSize: Number(form.get('areaSize') ?? 0),
      areaUnit: String(form.get('areaUnit') ?? 'Sq Ft') as AreaUnit,
      shortDescription: String(form.get('shortDescription') ?? ''),
      fullDescription: String(form.get('fullDescription') ?? ''),
      amenities: String(form.get('amenities') ?? '').split(',').map((x) => x.trim()).filter(Boolean),
      phone: String(form.get('phone') ?? ''),
      whatsapp: String(form.get('whatsapp') ?? ''),
      coverImage: 'https://picsum.photos/seed/mig-new/1200/800',
      galleryImages: ['https://picsum.photos/seed/mig-new-1/1200/800'],
      roadAccess: 'To be verified',
      facingDirection: 'To be verified',
      utilities: 'To be verified',
      landmarks: 'To be verified',
      isMigVerified: false,
      isFeatured: false,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    submitPendingProperty(listing)
    setSuccess('Your property listing has been submitted for verification.')
    setTimeout(() => navigate('/properties'), 1200)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Post Property</h1>
      <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl border border-white/10 bg-mig-card p-5 md:grid-cols-2">
        <input required name="fullName" placeholder="Full name" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input required name="memberId" placeholder="MIG Member ID" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input required name="title" placeholder="Property title" className="rounded-lg border border-white/15 bg-transparent px-3 py-2 md:col-span-2" />
        <select name="purpose" className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option>Buy</option><option>Sell</option><option>Rent</option></select>
        <select name="propertyType" className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option>Jagga (Land)</option><option>House</option><option>Apartment</option><option>Commercial</option><option>Office</option><option>Room</option><option>Others</option></select>
        <select name="district" className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2">{nepalDistricts.map((d) => <option key={d}>{d}</option>)}</select>
        <input name="localArea" placeholder="Local area / address" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input required name="price" type="number" placeholder="Price" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <div className="flex gap-2"><input required name="areaSize" type="number" placeholder="Area size" className="w-full rounded-lg border border-white/15 bg-transparent px-3 py-2" /><select name="areaUnit" className="rounded-lg border border-white/15 bg-mig-bg px-3 py-2"><option>Aana</option><option>Ropani</option><option>Kattha</option><option>Sq Ft</option></select></div>
        <input required name="shortDescription" placeholder="Short description" className="rounded-lg border border-white/15 bg-transparent px-3 py-2 md:col-span-2" />
        <textarea required name="fullDescription" placeholder="Full description" className="min-h-28 rounded-lg border border-white/15 bg-transparent px-3 py-2 md:col-span-2" />
        <input name="amenities" placeholder="Features/amenities (comma separated)" className="rounded-lg border border-white/15 bg-transparent px-3 py-2 md:col-span-2" />
        <input required name="phone" placeholder="Contact phone" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input required name="whatsapp" placeholder="WhatsApp" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input type="file" className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <input type="file" multiple className="rounded-lg border border-white/15 bg-transparent px-3 py-2" />
        <button type="submit" className="rounded-xl bg-mig-gold px-5 py-3 font-medium text-black md:col-span-2">Submit Property Listing</button>
      </form>
      {success && <p className="rounded-lg border border-mig-green/40 bg-mig-green/10 p-3 text-mig-green">{success}</p>}
    </div>
  )
}
