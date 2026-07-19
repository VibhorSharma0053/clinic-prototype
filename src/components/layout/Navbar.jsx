import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMenu, FiX, FiPhone, FiCalendar, FiFileText, 
  FiChevronDown, FiHome, FiInfo, FiGrid, FiUsers, 
  FiPackage, FiMail 
} from 'react-icons/fi'

const navLinks = [
  { name: 'Home', path: '/', icon: <FiHome /> },
  { name: 'About', path: '/about', icon: <FiInfo /> },
  { name: 'Services', path: '/services', icon: <FiGrid /> },
  { name: 'Doctors', path: '/doctors', icon: <FiUsers /> },
  { name: 'Health Packages', path: '/health-packages', icon: <FiPackage /> },
  { name: 'Test Reports', path: '/test-reports', icon: <FiFileText /> },
  { name: 'Contact', path: '/contact', icon: <FiMail /> },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-gradient-to-r from-primary-600 to-teal-600 text-white text-sm">
        <div className="container-custom flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <FiPhone className="text-xs" /> +91 XXXXX XXXXX
            </span>
            <span>info@clinic.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon - Sat: 8:00 AM - 9:00 PM</span>
            <span>|</span>
            <span>Sun: 9:00 AM - 1:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'glass shadow-lg shadow-primary-500/5' 
            : 'bg-white/95 backdrop-blur-sm'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow">
                <span className="text-white font-bold text-lg lg:text-xl">+</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display font-bold text-lg lg:text-xl text-gray-900 leading-tight">
                  ABC Clinic
                </h1>
                <p className="text-[10px] lg:text-xs text-primary-600 font-medium -mt-0.5">
                  & Diagnostics
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500"
                      layoutId="activeNavDot"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/test-reports"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-primary-600 border border-primary-200 rounded-xl hover:bg-primary-50 transition-all"
              >
                <FiFileText />
                Reports
              </Link>
              <Link
                to="/book-appointment"
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white gradient-primary rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all hover:-translate-y-0.5"
              >
                <FiCalendar />
                Book Appointment
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="container-custom py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        location.pathname === link.path
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {link.icon}
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-3 flex flex-col gap-2">
                  <Link
                    to="/test-reports"
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-primary-600 border border-primary-200 rounded-xl"
                  >
                    <FiFileText /> Download Report
                  </Link>
                  <Link
                    to="/book-appointment"
                    className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white gradient-primary rounded-xl"
                  >
                    <FiCalendar /> Book Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
