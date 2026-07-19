import React from 'react'
import { motion } from 'framer-motion'

const reasons = [
  {
    icon: '🔬',
    title: 'NABL Accredited Lab',
    description: 'Our pathology lab meets the highest quality standards with NABL accreditation ensuring accurate results.',
  },
  {
    icon: '⚡',
    title: 'Fast Report Delivery',
    description: 'Get your test reports within 4-6 hours. Download instantly from our online portal.',
  },
  {
    icon: '👨‍⚕️',
    title: 'Expert Specialists',
    description: '25+ experienced doctors across 10+ specializations providing comprehensive healthcare.',
  },
  {
    icon: '🏠',
    title: 'Home Sample Collection',
    description: 'Free home sample collection service available within a 10 km radius for your convenience.',
  },
  {
    icon: '💰',
    title: 'Affordable Pricing',
    description: 'Quality healthcare at competitive prices with special discounts on health packages.',
  },
  {
    icon: '⏰',
    title: 'Extended Hours',
    description: 'Open 6 days a week with extended hours. Emergency services available round the clock.',
  },
]

export default function WhyChooseUs() {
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
            Why Choose Us
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            Why Patients <span className="gradient-text">Trust Us</span>
          </h2>
          <p className="text-gray-500">
            We combine medical expertise with modern technology to deliver the best healthcare experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-3xl p-6 card-shadow hover-lift border border-gray-100 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
