import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiPrinter, FiShare2 } from 'react-icons/fi'

export default function ReportPreview({ report, isOpen, onClose }) {
  if (!report) return null

  const handleDownload = () => {
    alert('PDF Download initiated! (Demo feature)')
  }

  const handlePrint = () => {
    window.print()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: `Report - ${report.id}`, text: `Test Report for ${report.patientName}` })
    } else {
      alert('Report link copied to clipboard! (Demo feature)')
    }
  }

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
          />

          <motion.div
            className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white rounded-t-3xl border-b border-gray-100 p-6 flex items-center justify-between z-10">
              <h2 className="font-display font-bold text-xl text-gray-900">
                Test Report
              </h2>
              <div className="flex items-center gap-2">
                <button onClick={handleDownload} className="p-2 rounded-xl hover:bg-primary-50 text-primary-600 transition-colors" title="Download PDF">
                  <FiDownload size={18} />
                </button>
                <button onClick={handlePrint} className="p-2 rounded-xl hover:bg-primary-50 text-primary-600 transition-colors" title="Print">
                  <FiPrinter size={18} />
                </button>
                <button onClick={handleShare} className="p-2 rounded-xl hover:bg-primary-50 text-primary-600 transition-colors" title="Share">
                  <FiShare2 size={18} />
                </button>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors">
                  <FiX size={20} />
                </button>
              </div>
            </div>

            {/* Report Content */}
            <div className="p-6 space-y-6">
              {/* Clinic Header */}
              <div className="text-center border-b border-gray-200 pb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">+</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">ABC Clinic & Diagnostics</h3>
                    <p className="text-xs text-gray-500">NABL Accredited | ISO 9001:2015</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">123, Medical Complex, Civil Lines, Kanpur - 208001</p>
              </div>

              {/* Patient Info */}
              <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-2xl p-4">
                <div>
                  <p className="text-xs text-gray-400">Patient Name</p>
                  <p className="font-semibold text-sm">{report.patientName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Report ID</p>
                  <p className="font-mono font-semibold text-sm text-primary-600">{report.id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Age / Gender</p>
                  <p className="font-semibold text-sm">{report.age} yrs / {report.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Referred By</p>
                  <p className="font-semibold text-sm">{report.referredBy}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Test Date</p>
                  <p className="font-semibold text-sm">{report.testDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Report Date</p>
                  <p className="font-semibold text-sm">{report.reportDate || 'Pending'}</p>
                </div>
              </div>

              {/* Test Results */}
              <div>
                <h4 className="font-display font-semibold text-lg mb-4">Test Results</h4>
                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-primary-50">
                      <tr>
                        <th className="text-left p-3 font-semibold text-primary-700">Test Name</th>
                        <th className="text-left p-3 font-semibold text-primary-700">Result</th>
                        <th className="text-left p-3 font-semibold text-primary-700 hidden sm:table-cell">Value</th>
                        <th className="text-left p-3 font-semibold text-primary-700 hidden sm:table-cell">Reference</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.tests.map((test, i) => (
                        <tr key={i} className="border-t border-gray-100">
                          <td className="p-3 font-medium">{test.name}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              test.result === 'Normal' ? 'bg-green-50 text-green-600' :
                              test.result === 'Pending' ? 'bg-yellow-50 text-yellow-600' :
                              test.result === 'Low' ? 'bg-red-50 text-red-600' :
                              'bg-orange-50 text-orange-600'
                            }`}>
                              {test.result}
                            </span>
                          </td>
                          <td className="p-3 text-gray-600 hidden sm:table-cell">{test.value}</td>
                          <td className="p-3 text-gray-400 hidden sm:table-cell">{test.reference}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 pt-4 text-center">
                <p className="text-xs text-gray-400">
                  This is a computer-generated report. For any queries, contact us at +91 XXXXX XXXXX
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Verified by: {report.doctorName}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
