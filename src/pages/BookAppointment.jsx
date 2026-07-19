import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCalendar, FiUser, FiPhone, FiMail, FiClock, FiMessageSquare } from 'react-icons/fi'
import { doctors, departments } from '../data/doctors'
import AppointmentSuccess from '../components/modals/AppointmentSuccess'

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM'
]

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', age: '', gender: '',
    department: '', doctor: '', date: '', time: '', symptoms: '', message: ''
  })
  
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('')

  const filteredDoctors = formData.department
    ? doctors.filter(d => d.specialization === formData.department)
    : doctors

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormData({ ...formData, time: selectedTimeSlot })
    setShowSuccess(true)
  }

  const generateId = () => `APT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              <FiCalendar className="inline mr-2" /> Appointment
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              Book Your <span className="gradient-text">Appointment</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Schedule your visit with our expert doctors in just a few simple steps
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <motion.form 
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 lg:p-10 card-shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-8">Patient Information</h2>
            
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FiUser className="inline mr-1" /> Full Name *
                </label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FiPhone className="inline mr-1" /> Mobile Number *
                </label>
                <input 
                  type="tel" 
                  name="mobile"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FiMail className="inline mr-1" /> Email
                </label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Age *</label>
                  <input 
                    type="number" 
                    name="age"
                    required
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Gender *</label>
                  <select 
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm bg-white"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Appointment Details</h2>
            
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Department *</label>
                <select 
                  name="department"
                  required
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Doctor</label>
                <select 
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm bg-white"
                >
                  <option value="">Any Available Doctor</option>
                  {filteredDoctors.map(doc => (
                    <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialization}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FiCalendar className="inline mr-1" /> Preferred Date *
                </label>
                <input 
                  type="date" 
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FiMessageSquare className="inline mr-1" /> Symptoms
                </label>
                <input 
                  type="text" 
                  name="symptoms"
                  placeholder="e.g., Fever, Headache"
                  value={formData.symptoms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
                />
              </div>
            </div>

            {/* Time Slots */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <FiClock className="inline mr-1" /> Select Time Slot *
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2">
                {timeSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium transition-all ${
                      selectedTimeSlot === slot
                        ? 'gradient-primary text-white shadow-lg shadow-primary-500/20'
                        : 'bg-gray-50 text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Available Doctors */}
            {formData.department && filteredDoctors.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Available Doctors</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {filteredDoctors.map(doc => (
                    <div 
                      key={doc.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        formData.doctor === doc.name 
                          ? 'border-primary-300 bg-primary-50' 
                          : 'border-gray-200 hover:border-primary-200'
                      }`}
                      onClick={() => setFormData({ ...formData, doctor: doc.name })}
                    >
                      <img 
                        src={doc.image} 
                        alt={doc.name}
                        className="w-10 h-10 rounded-full object-cover" 
                      />
                      <div>
                        <p className="font-medium text-sm text-gray-900">{doc.name}</p>
                        <p className="text-xs text-gray-500">{doc.qualification} • ₹{doc.consultationFee}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Message */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Message</label>
              <textarea 
                name="message"
                rows={3}
                placeholder="Any additional information..."
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 gradient-primary text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-primary-500/30 transition-all hover:-translate-y-0.5 text-lg"
            >
              <FiCalendar className="inline mr-2" /> Confirm Appointment
            </button>
          </motion.form>
        </div>
      </section>

      <AppointmentSuccess 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)}
        appointmentData={{
          id: generateId(),
          name: formData.name || 'Patient',
          department: formData.department || 'General',
          date: formData.date || 'Tomorrow',
          time: selectedTimeSlot || '10:00 AM',
        }}
      />
    </>
  )
}
