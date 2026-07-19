import React from 'react'
import { motion } from 'framer-motion'
import { doctors } from '../data/doctors'
import DoctorCard from '../components/ui/DoctorCard'

export default function Doctors() {
  return (
    <>
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              Our Team
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              Meet Our <span className="gradient-text">Expert Doctors</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Experienced specialists dedicated to providing you with the best healthcare
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctors.map((doctor, i) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
