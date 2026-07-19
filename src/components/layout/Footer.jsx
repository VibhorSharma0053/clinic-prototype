import React from 'react'
import { Link } from 'react-router-dom'
import { 
  FiPhone, FiMail, FiMapPin, FiClock, 
  FiArrowRight, FiFacebook, FiInstagram, FiTwitter, FiYoutube 
} from 'react-icons/fi'

export default function Footer() {
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Our Doctors', path: '/doctors' },
    { name: 'Health Packages', path: '/health-packages' },
    { name: 'Book Appointment', path: '/book-appointment' },
    { name: 'Test Reports', path: '/test-reports' },
    { name: 'Contact Us', path: '/contact' },
  ]

  const services = [
    'General Physician', 'Pediatrics', 'Gynecology', 'Orthopedics',
    'Blood Tests', 'X-Ray', 'Ultrasound', 'Health Packages'
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA Banner */}
      <div className="gradient-primary">
        <div className="container-custom py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
                Need a Health Checkup?
              </h3>
              <p className="text-primary-100 mt-2">
                Book your appointment today and get 20% off on health packages
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Book Appointment <FiArrowRight />
              </Link>
              <a
                href="tel:+91XXXXXXXXXX"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                <FiPhone /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">+</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">ABC Clinic</h3>
                <p className="text-xs text-primary-400">& Diagnostics</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              Your trusted healthcare partner providing quality medical services, 
              advanced diagnostics, and compassionate patient care since 2010.
            </p>
            <div className="flex items-center gap-3">
              {[FiFacebook, FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-all hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                  >
                    <FiArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group"
                  >
                    <FiArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-5">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-primary-400 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-400">
                  123, Medical Complex, Civil Lines,<br />
                  Kanpur, Uttar Pradesh - 208001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-primary-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">+91 XXXXX XXXXX</p>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-primary-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">info@clinic.com</p>
              </div>
              <div className="flex items-start gap-3">
                <FiClock className="text-primary-400 mt-1 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p>Mon - Sat: 8:00 AM - 9:00 PM</p>
                  <p>Sunday: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ABC Clinic & Diagnostics. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
