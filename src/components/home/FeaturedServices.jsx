import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { services } from '../../data/services'

export default function FeaturedServices() {
  const featured = services.filter(s => s.popular).slice(0, 6)

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Featured <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-500">
            Comprehensive healthcare services with modern diagnostics and expert care
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service, i) => (
            <motion.div
              key={service.id}
              className="bg-white rounded-3xl p-6 card-shadow hover-lift hover-glow border border-gray-100 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {service.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="font-semibold text-primary-600">₹{service.price}</span>
                <Link 
                  to="/book-appointment"
                  className="inline-flex items-center gap-1 text-sm text-primary-600 font-medium hover:gap-2 transition-all"
                >
                  Book Now <FiArrowRight />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-3 gradient-primary text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-primary-500/30 transition-all hover:-translate-y-1"
          >
            View All Services <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
