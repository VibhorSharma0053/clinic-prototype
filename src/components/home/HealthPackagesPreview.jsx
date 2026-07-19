import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { healthPackages } from '../../data/packages'

export default function HealthPackagesPreview() {
  const featured = healthPackages.slice(0, 3)

  return (
    <section className="section-padding bg-gray-50/50">
      <div className="container-custom">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
            Health Packages
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Preventive <span className="gradient-text">Health Packages</span>
          </h2>
          <p className="text-gray-500">
            Comprehensive health checkups at special discounted prices
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {featured.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              className={`relative bg-white rounded-3xl p-6 lg:p-8 card-shadow hover-lift border ${
                pkg.recommended ? 'border-primary-300 ring-2 ring-primary-100' : 'border-gray-100'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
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

              <div className="space-y-2 mb-6">
                {pkg.tests.slice(0, 5).map((test, j) => (
                  <div key={j} className="flex items-start gap-2 text-sm text-gray-600">
                    <FiCheck className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{test}</span>
                  </div>
                ))}
                {pkg.tests.length > 5 && (
                  <p className="text-xs text-primary-600 font-medium">+{pkg.tests.length - 5} more tests</p>
                )}
              </div>

              <Link
                to="/book-appointment"
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all hover:-translate-y-0.5 ${
                  pkg.recommended
                    ? 'gradient-primary text-white hover:shadow-lg hover:shadow-primary-500/30'
                    : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                }`}
              >
                Book Package <FiArrowRight />
              </Link>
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
            to="/health-packages"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
          >
            View All Packages <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
