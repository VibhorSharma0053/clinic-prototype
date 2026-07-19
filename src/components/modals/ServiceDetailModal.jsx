import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiX, FiClock, FiCalendar } from 'react-icons/fi'

export default function ServiceDetailModal({ service, isOpen, onClose }) {
  if (!service) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative bg-white rounded-3xl p-6 lg:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"
            >
              <FiX size={20} />
            </button>

            <div className="text-5xl mb-4">{service.icon}</div>
            
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">
              {service.name}
            </h2>
            
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full mb-4">
              {service.category}
            </span>

            <p className="text-gray-600 leading-relaxed mb-6">
              {service.description}
            </p>

            <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <FiClock className="text-primary-500" /> Estimated Time
                </span>
                <span className="font-medium text-gray-900">{service.estimatedTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Price</span>
                <span className="font-bold text-xl gradient-text">₹{service.price}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Link
                to="/book-appointment"
                className="flex-1 flex items-center justify-center gap-2 py-3 gradient-primary text-white font-medium rounded-xl hover:shadow-lg transition-all"
                onClick={onClose}
              >
                <FiCalendar /> Book Now
              </Link>
              <button
                onClick={onClose}
                className="px-6 py-3 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-all"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
