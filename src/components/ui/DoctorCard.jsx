import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiStar, FiCalendar, FiClock } from 'react-icons/fi'

export default function DoctorCard({ doctor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group bg-white rounded-3xl overflow-hidden card-shadow hover-lift border border-gray-100"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={doctor.image} 
          alt={doctor.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-1 mb-1">
            <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
            <span className="text-white text-sm font-medium">{doctor.rating}</span>
            <span className="text-white/70 text-xs">({doctor.reviews} reviews)</span>
          </div>
        </div>

        <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-primary-600">
          {doctor.experience}
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-gray-900">{doctor.name}</h3>
        <p className="text-primary-600 text-sm font-medium">{doctor.specialization}</p>
        <p className="text-gray-400 text-xs mt-1">{doctor.qualification}</p>

        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
          <FiCalendar className="text-primary-500" />
          <span>{doctor.availableDays.join(', ')}</span>
        </div>
        
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
          <FiClock className="text-primary-500" />
          <span>{doctor.timing}</span>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">Consultation</span>
            <p className="font-semibold text-primary-600">₹{doctor.consultationFee}</p>
          </div>
          <Link 
            to="/book-appointment"
            className="px-5 py-2.5 text-sm font-medium text-white gradient-primary rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all hover:-translate-y-0.5"
          >
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
