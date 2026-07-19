import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiGrid, FiList } from 'react-icons/fi'
import { services, serviceCategories } from '../data/services'
import ServiceCard from '../components/ui/ServiceCard'
import ServiceDetailModal from '../components/modals/ServiceDetailModal'
import { useNavigate } from 'react-router-dom'

export default function Services() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedService, setSelectedService] = useState(null)
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    return services.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                            s.description.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || s.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              Our Services
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              All <span className="gradient-text">Services</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our comprehensive range of clinical, diagnostic, and imaging services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 py-4">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md w-full">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
              />
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 flex-wrap">
              {serviceCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    category === cat
                      ? 'gradient-primary text-white shadow-lg shadow-primary-500/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <p className="text-sm text-gray-500 mb-6">{filtered.length} services found</p>
          
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((service, i) => (
                <ServiceCard 
                  key={service.id} 
                  service={service} 
                  index={i} 
                  onBookNow={() => navigate('/book-appointment')}
                  onLearnMore={(s) => setSelectedService(s)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display font-semibold text-xl text-gray-900 mb-2">No services found</h3>
              <p className="text-gray-500">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </section>

      <ServiceDetailModal 
        service={selectedService} 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
      />
    </>
  )
}
