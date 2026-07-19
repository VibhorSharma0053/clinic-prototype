import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCalendar, FiArrowRight, FiFileText, FiPlay } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero min-h-[90vh] flex items-center">
      {/* Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-primary-300/20 rounded-full blur-xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-teal-300/20 rounded-full blur-xl animate-pulse-slow" />
        
        {/* Medical Crosses */}
        <motion.div
          className="absolute top-20 right-20 text-primary-200/40 text-6xl font-light hidden lg:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          +
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-teal-200/30 text-4xl font-light hidden lg:block"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          +
        </motion.div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 rounded-full text-sm text-primary-600 font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Trusted by 10,000+ Patients
            </motion.div>

            <motion.h1
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Your Health,{' '}
              <span className="gradient-text">Our Priority</span>
            </motion.h1>

            <motion.p
              className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Experience world-class healthcare with advanced diagnostics, 
              expert doctors, and compassionate care — all under one roof.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 gradient-primary text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-primary-500/30 transition-all hover:-translate-y-1 text-lg"
              >
                <FiCalendar /> Book Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl border border-gray-200 hover:border-primary-200 hover:text-primary-600 transition-all hover:-translate-y-1 text-lg shadow-sm"
              >
                View Services <FiArrowRight />
              </Link>
            </motion.div>

            <motion.div
              className="flex items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Link
                to="/test-reports"
                className="flex items-center gap-2 text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors"
              >
                <FiFileText /> Download Report
              </Link>
              <span className="text-gray-300">|</span>
              <button className="flex items-center gap-2 text-sm text-gray-500 font-medium hover:text-primary-600 transition-colors group">
                <span className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                  <FiPlay className="text-primary-600" size={12} />
                </span>
                Watch Tour
              </button>
            </motion.div>
          </div>

          {/* Right - Doctor Image / Illustration */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 gradient-primary rounded-full opacity-10 animate-pulse-slow" />
                <div className="absolute inset-4 bg-gradient-to-br from-primary-100 to-teal-100 rounded-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=600&fit=crop&crop=face"
                    alt="Doctor"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Cards */}
                <motion.div
                  className="absolute top-8 -left-4 bg-white rounded-2xl p-4 shadow-xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 text-xl">
                      ✓
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Lab Results</p>
                      <p className="font-semibold text-sm text-gray-900">Ready in 4 Hrs</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-12 -right-4 bg-white rounded-2xl p-4 shadow-xl"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 text-xl">
                      👨‍⚕️
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Expert Doctors</p>
                      <p className="font-semibold text-sm text-gray-900">15+ Specialists</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-2 left-1/4 bg-white rounded-2xl p-4 shadow-xl"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-teal-400 border-2 border-white" />
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">10K+</p>
                      <p className="text-xs text-gray-400">Happy Patients</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
