import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheck, FiCalendar, FiHome } from 'react-icons/fi'

export default function AppointmentSuccess({ isOpen, onClose, appointmentData }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          <motion.div
            className="relative bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <motion.div 
              className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: 'spring' }}
              >
                <FiCheck className="text-white" size={36} />
              </motion.div>
            </motion.div>

            <motion.h2 
              className="font-display font-bold text-2xl text-gray-900 mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Appointment Booked!
            </motion.h2>

            <motion.p 
              className="text-gray-500 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Your appointment has been successfully scheduled
            </motion.p>

            <motion.div 
              className="bg-primary-50 rounded-2xl p-4 mb-6 text-left space-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Appointment ID</span>
                <span className="font-mono font-bold text-primary-600">
                  {appointmentData?.id || 'APT-2024-1234'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Patient</span>
                <span className="font-medium">{appointmentData?.name || 'Patient Name'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Department</span>
                <span className="font-medium">{appointmentData?.department || 'General'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Date & Time</span>
                <span className="font-medium">{appointmentData?.date || 'Tomorrow'} • {appointmentData?.time || '10:00 AM'}</span>
              </div>
            </motion.div>

            <div className="flex gap-3">
              <Link
                to="/"
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-all"
                onClick={onClose}
              >
                <FiHome /> Home
              </Link>
              <button
                onClick={onClose}
                className="flex-1 py-3 gradient-primary text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
