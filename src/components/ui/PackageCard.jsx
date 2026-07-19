import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheck, FiArrowRight } from 'react-icons/fi'

export default function PackageCard({ pkg, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`relative bg-white rounded-3xl p-6 lg:p-8 card-shadow hover-lift border ${
        pkg.recommended ? 'border-primary-300 ring-2 ring-primary-100' : 'border-gray-100'
      }`}
    >
      {pkg.recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 gradient-primary text-white text-xs font-semibold rounded-full">
          ★ Recommended
        </div>
      )}

      {pkg.discount && (
        <div className="absolute top-4 right-4 px-3 py-1 bg-red-50 text-red-500 text-xs font-bold rounded-full">
          {pkg.discount}% OFF
        </div>
      )}

      <div className="text-4xl mb-4">{pkg.icon}</div>
      
      <h3 className="font-display font-bold text-xl text-gray-900">{pkg.name}</h3>
      <p className="text-sm text-gray-500 mt-1 mb-4">{pkg.description}</p>

      <div className="flex items-baseline gap-2 mb-6">
        <span className="text-3xl font-bold gradient-text">₹{pkg.discountedPrice}</span>
        <span className="text-lg text-gray-400 line-through">₹{pkg.originalPrice}</span>
      </div>

      <div className="space-y-2.5 mb-6">
        {pkg.tests.map((test, i) => (
          <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
            <FiCheck className="text-green-500 mt-0.5 flex-shrink-0" />
            <span>{test}</span>
          </div>
        ))}
      </div>

      <Link
        to="/book-appointment"
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all hover:-translate-y-0.5 ${
          pkg.recommended || pkg.popular
            ? 'gradient-primary text-white hover:shadow-lg hover:shadow-primary-500/30'
            : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
        }`}
      >
        Book Package <FiArrowRight />
      </Link>
    </motion.div>
  )
}
