import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PropertyCard } from '../components/PropertyCard'
import { getApprovedProperties } from '../utils/storage'

export function LandingPage() {
  const featured = getApprovedProperties().filter((p) => p.isFeatured).slice(0, 3)
  const stats = ['Verified Member Listings', 'Buy / Sell / Rent', 'Direct Contact', 'Community-first Property Network']

  return (
    <div className="space-y-12">
      <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-white/10 bg-gradient-to-br from-mig-card to-transparent p-8 text-center">
        <h1 className="text-3xl font-bold sm:text-5xl">Find trusted properties within the MIG community</h1>
        <p className="mx-auto mt-4 max-w-3xl text-mig-muted">Browse jagga, homes, apartments, and commercial spaces posted by verified MIG members.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/properties" className="rounded-xl bg-mig-gold px-5 py-3 font-medium text-black shadow-glow">Explore Properties</Link>
          <Link to="/post-property" className="rounded-xl border border-white/20 px-5 py-3 text-mig-white hover:bg-white/10">Post Property</Link>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map((s) => <div key={s} className="rounded-xl border border-white/10 bg-mig-card p-4 text-sm text-mig-muted">{s}</div>)}</section>
      <section className="space-y-4"><h2 className="text-2xl font-semibold">Featured Properties</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{featured.map((property, i) => <motion.div key={property.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}><PropertyCard property={property} /></motion.div>)}</div></section>
      <section className="rounded-2xl border border-white/10 bg-mig-card p-6">
        <h3 className="text-xl font-semibold">How it works</h3>
        <ol className="mt-3 grid gap-2 text-mig-muted md:grid-cols-2">
          <li>1. Explore listings</li><li>2. Filter by location/type/price</li><li>3. View details</li><li>4. Contact owner directly</li>
        </ol>
      </section>
      <section className="rounded-2xl border border-mig-gold/40 bg-mig-card p-8 text-center shadow-glow">
        <h3 className="text-2xl font-semibold">Start your trusted property journey with MIG</h3>
        <p className="mt-2 text-mig-muted">Trusted properties. Verified members. One community network.</p>
      </section>
    </div>
  )
}
