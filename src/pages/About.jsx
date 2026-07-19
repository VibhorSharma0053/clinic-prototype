import React from 'react'
import { motion } from 'framer-motion'
import AnimatedCounter from '../components/ui/AnimatedCounter'
import { FiAward, FiTarget, FiEye, FiHeart, FiShield, FiUsers, FiCheckCircle } from 'react-icons/fi'

const timeline = [
  { year: '2010', title: 'Clinic Founded', description: 'Started as a small general physician practice in Kanpur.' },
  { year: '2013', title: 'Pathology Lab Added', description: 'Expanded with an in-house diagnostic laboratory.' },
  { year: '2016', title: 'Multi-Specialty', description: 'Grew into a multi-specialty clinic with 10+ departments.' },
  { year: '2019', title: 'NABL Accreditation', description: 'Lab received NABL accreditation for quality standards.' },
  { year: '2022', title: 'Digital Transformation', description: 'Launched online booking, digital reports, and telemedicine.' },
  { year: '2024', title: 'Expansion', description: 'Opened second branch with advanced imaging facilities.' },
]

const certifications = [
  { icon: '🏆', name: 'NABL Accredited', description: 'National Accreditation Board for Laboratories' },
  { icon: '📜', name: 'ISO 9001:2015', description: 'Quality Management System Certified' },
  { icon: '⭐', name: 'Google 4.8★', description: 'Highest Rated Clinic in the Region' },
  { icon: '🏥', name: 'NABH Compliant', description: 'National Accreditation Board for Healthcare' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero section-padding">
        <div className="container-custom">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              About Us
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-6">
              Committed to Your <span className="gradient-text">Health & Wellness</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Since 2010, ABC Clinic & Diagnostics has been providing compassionate healthcare services with a commitment to excellence, innovation, and patient satisfaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-primary-100 to-teal-100 rounded-3xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=450&fit=crop"
                    alt="Clinic"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <motion.div
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="font-display font-extrabold text-3xl gradient-text">
                    <AnimatedCounter end={14} suffix="+" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Years of Excellence</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
                Our Story
              </span>
              <h2 className="font-display font-bold text-3xl text-gray-900 mb-6">
                From a Small Clinic to a <span className="gradient-text">Trusted Healthcare Brand</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  What started as a single-doctor practice in 2010 has grown into one of Kanpur's most trusted healthcare facilities. Dr. Raj Sharma founded ABC Clinic with a simple vision: to make quality healthcare accessible and affordable.
                </p>
                <p>
                  Today, we operate a multi-specialty clinic with 25+ expert doctors, an NABL-accredited pathology lab, and advanced diagnostic facilities — serving over 10,000 patients annually.
                </p>
                <p>
                  Our commitment to medical excellence, patient comfort, and continuous innovation drives us to deliver the best healthcare experience every day.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50/50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-white rounded-3xl p-8 card-shadow border border-gray-100 hover-lift"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center text-white mb-5">
                <FiTarget size={24} />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, affordable, and high-quality healthcare services with a patient-centric approach, leveraging modern technology and medical expertise to improve community health outcomes.
              </p>
            </motion.div>

            <motion.div 
              className="bg-white rounded-3xl p-8 card-shadow border border-gray-100 hover-lift"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center text-white mb-5">
                <FiEye size={24} />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and technologically advanced healthcare facility in the region, setting new benchmarks in patient care, diagnostic accuracy, and clinical excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl text-gray-900 mb-4">
              Certifications & <span className="gradient-text">Accreditations</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-3xl p-6 card-shadow border border-gray-100 text-center hover-lift"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl mb-3">{cert.icon}</div>
                <h4 className="font-display font-bold text-gray-900 mb-1">{cert.name}</h4>
                <p className="text-xs text-gray-500">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50/50">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl text-gray-900 mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2" />
            
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                className={`relative flex items-center gap-6 mb-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`}>
                  <div className="bg-white rounded-2xl p-5 card-shadow border border-gray-100 inline-block">
                    <span className="text-sm font-bold gradient-text">{item.year}</span>
                    <h4 className="font-display font-semibold text-gray-900 mt-1">{item.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary-500 rounded-full transform -translate-x-1/2 ring-4 ring-primary-100 z-10" />
                
                <div className="flex-1 hidden md:block" />

                {/* Mobile view */}
                <div className="ml-10 md:hidden bg-white rounded-2xl p-5 card-shadow border border-gray-100">
                  <span className="text-sm font-bold gradient-text">{item.year}</span>
                  <h4 className="font-display font-semibold text-gray-900 mt-1">{item.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-3xl text-gray-900 mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <FiHeart />, title: 'Compassion', desc: 'We treat every patient with empathy and care' },
              { icon: <FiShield />, title: 'Integrity', desc: 'Transparent practices and honest communication' },
              { icon: <FiAward />, title: 'Excellence', desc: 'Highest standards in medical care and diagnostics' },
              { icon: <FiUsers />, title: 'Teamwork', desc: 'Collaborative approach for the best outcomes' },
            ].map((value, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-3xl p-6 card-shadow border border-gray-100 text-center hover-lift"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                  {value.icon}
                </div>
                <h4 className="font-display font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-sm text-gray-500">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
