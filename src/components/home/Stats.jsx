import React from 'react'
import { motion } from 'framer-motion'
import AnimatedCounter from '../ui/AnimatedCounter'

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience', icon: '🏆' },
  { value: 10000, suffix: '+', label: 'Happy Patients', icon: '😊' },
  { value: 25, suffix: '+', label: 'Expert Doctors', icon: '👨‍⚕️' },
  { value: 50, suffix: '+', label: 'Lab Tests', icon: '🔬' },
]

export default function Stats() {
  return (
    <section className="relative -mt-10 z-20">
      <div className="container-custom">
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-3xl p-6 card-shadow-lg border border-gray-100 text-center hover-lift"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="font-display font-extrabold text-3xl lg:text-4xl gradient-text mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
