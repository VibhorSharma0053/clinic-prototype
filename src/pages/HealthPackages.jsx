import React from 'react'
import { motion } from 'framer-motion'
import { healthPackages } from '../data/packages'
import PackageCard from '../components/ui/PackageCard'

export default function HealthPackages() {
  return (
    <>
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              Health Packages
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              Preventive <span className="gradient-text">Health Packages</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Comprehensive health checkups at special discounted prices. Prevention is better than cure!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {healthPackages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>

          {/* Info */}
          <motion.div 
            className="mt-12 bg-primary-50 rounded-3xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display font-bold text-xl text-gray-900 mb-3">
              Need a Custom Package?
            </h3>
            <p className="text-gray-600 mb-5 max-w-lg mx-auto">
              We can create a personalized health package based on your specific needs. 
              Contact us to discuss your requirements.
            </p>
            <a 
              href="tel:+91XXXXXXXXXX"
              className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              📞 Call +91 XXXXX XXXXX
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
