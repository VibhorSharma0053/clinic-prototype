import React from 'react'
import { motion } from 'framer-motion'
import ContactSection from '../components/home/ContactSection'

export default function Contact() {
  return (
    <>
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              Contact
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              We'd love to hear from you. Reach out to us for appointments, queries, or feedback.
            </p>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
