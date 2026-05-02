import { Link, useParams } from 'react-router-dom'
import { getApprovedProperties } from '../utils/storage'
import { PropertyCard } from '../components/PropertyCard'

export function PropertyDetailPage() {
  const { id } = useParams()
  const properties = getApprovedProperties()
  const property = properties.find((p) => p.id === id)
  if (!property) return <p className="text-mig-muted">Property not found.</p>

  const similar = properties.filter((p) => p.id !== property.id && p.district === property.district).slice(0, 3)

  return (
    <div className="space-y-8">
      <img src={property.coverImage} alt={property.title} className="h-72 w-full rounded-2xl object-cover" />
      <section className="rounded-2xl border border-white/10 bg-mig-card p-6">
        <h1 className="text-3xl font-bold">{property.title}</h1>
        <p className="mt-2 text-mig-muted">{property.ownerName} | {property.district}{property.localArea ? `, ${property.localArea}` : ''}</p>
        <p className="mt-2 text-2xl font-bold text-mig-gold">NPR {property.price.toLocaleString()}</p>
        <p className="mt-2 text-mig-muted">{property.areaSize} {property.areaUnit} | {property.purpose} | {property.propertyType}</p>
        <p className="mt-4 text-mig-muted">{property.fullDescription}</p>
        <ul className="mt-4 grid gap-2 text-sm text-mig-muted md:grid-cols-2">
          <li>Road access: {property.roadAccess}</li>
          <li>Facing direction: {property.facingDirection}</li>
          <li>Water/electricity: {property.utilities}</li>
          <li>Nearby landmarks: {property.landmarks}</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">{property.amenities.map((a) => <span key={a} className="rounded-full border border-white/20 px-3 py-1 text-sm">{a}</span>)}</div>
      </section>
      <section className="rounded-2xl border border-white/10 bg-mig-card p-6">
        <h3 className="text-lg font-semibold">Contact Panel</h3>
        <p className="mt-2 text-mig-muted">Phone: {property.phone}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="rounded-lg border border-white/20 px-4 py-2">WhatsApp</button>
          <button className="rounded-lg border border-white/20 px-4 py-2">Call</button>
          <button className="rounded-lg border border-white/20 px-4 py-2">Share</button>
        </div>
      </section>
      <section><h2 className="mb-3 text-2xl font-semibold">Similar Properties</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{similar.map((p) => <PropertyCard key={p.id} property={p} />)}</div></section>
      <section className="rounded-2xl border border-mig-gold/40 bg-mig-card p-8 text-center">
        <h3 className="text-2xl font-semibold">Want to post your property on MIG Real Estate?</h3>
        <p className="mt-2 text-mig-muted">Reach trusted MIG members directly.</p>
        <Link to="/post-property" className="mt-4 inline-block rounded-xl bg-mig-gold px-5 py-3 font-medium text-black">Post Property</Link>
      </section>
    </div>
  )
}
