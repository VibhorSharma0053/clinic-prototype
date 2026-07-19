import React from 'react'
import { motion } from 'framer-motion'
import { FiClock, FiArrowRight } from 'react-icons/fi'

export default function ServiceCard({ service, index, onBookNow, onLearnMore }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group bg-white rounded-3xl p-6 card-shadow hover-lift hover-glow border border-gray-100 cursor-pointer relative overflow-hidden"
      onClick={() => onLearnMore?.(service)}
    >
      {service.popular && (
        <div className="absolute top-4 right-4 px-3 py-1 bg-primary-50 text-primary-600 text-xs font-semibold rounded-full">
          Popular
        </div>
      )}
      
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
        {service.icon}
      </div>
      
      <h3 className="font-display font-semibold text-lg text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
        {service.name}
      </h3>
      
      <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
        {service.description}
      </p>

      <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
        <span className="flex items-center gap-1">
          <FiClock className="text-primary-500" />
          {service.estimatedTime}
        </span>
        <span className="font-semibold text-primary-600">₹{service.price}</span>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); onBookNow?.(service) }}
          className="flex-1 py-2.5 text-sm font-medium text-white gradient-primary rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all text-center"
        >
          Book Now
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onLearnMore?.(service) }}
          className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-primary-600 hover:border-primary-200 transition-all"
        >
          <FiArrowRight />
        </button>
      </div>
    </motion.div>
  )
}
