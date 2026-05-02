import { BadgeCheck, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Property } from '../types/property'
import { Link } from 'react-router-dom'

interface Props {
  property: Property
}

export function PropertyCard({ property }: Props) {
  const cardStyle = property.isFeatured ? 'border-mig-gold/70 shadow-glow' : 'border-white/10'
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className={`rounded-2xl border bg-mig-card p-4 backdrop-blur-md transition ${cardStyle}`}
    >
      <img src={property.coverImage} alt={property.title} className="h-44 w-full rounded-xl object-cover" />
      <div className="mt-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-mig-blue/40 bg-mig-blue/10 px-2 py-1 text-xs text-mig-blue">{property.purpose}</span>
          {property.isFeatured && <span className="rounded-full border border-mig-gold/50 bg-mig-gold/10 px-2 py-1 text-xs text-mig-gold">Featured</span>}
          {property.isMigVerified && <span className="inline-flex items-center gap-1 text-xs text-mig-green"><BadgeCheck size={14} /> MIG Verified</span>}
        </div>
        <h3 className="text-lg font-semibold text-mig-white">{property.title}</h3>
        <p className="text-sm text-mig-muted">{property.ownerName} | {property.propertyType}</p>
        <p className="text-sm text-mig-muted">{property.district}{property.localArea ? `, ${property.localArea}` : ''} | {property.areaSize} {property.areaUnit}</p>
        <p className="text-sm text-mig-muted">{property.shortDescription}</p>
        <p className="text-xl font-bold text-mig-gold">NPR {property.price.toLocaleString()}</p>
        <div className="flex gap-2 pt-2">
          <Link to={`/property/${property.id}`} className="rounded-lg border border-mig-gold/40 px-3 py-2 text-sm text-mig-white hover:bg-mig-gold/15">View Details</Link>
          <button className="rounded-lg border border-white/20 px-3 py-2 text-sm text-mig-muted hover:text-mig-white">
            Contact
          </button>
          {property.isFeatured && <Star size={16} className="ml-auto text-mig-gold" />}
        </div>
      </div>
    </motion.article>
  )
}
