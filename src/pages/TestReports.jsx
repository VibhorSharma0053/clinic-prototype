import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiFileText, FiDownload, FiPrinter, FiShare2, FiEye } from 'react-icons/fi'
import { sampleReports } from '../data/reports'
import ReportPreview from '../components/modals/ReportPreview'

export default function TestReports() {
  const [searchType, setSearchType] = useState('reportId')
  const [searchValue, setSearchValue] = useState('')
  const [results, setResults] = useState(null)
  const [searched, setSearched] = useState(false)
  const [selectedReport, setSelectedReport] = useState(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    setSearched(true)
    
    const found = sampleReports.filter(r => {
      if (searchType === 'reportId') return r.id.toLowerCase().includes(searchValue.toLowerCase())
      return r.mobile.includes(searchValue)
    })
    
    setResults(found)
  }

  const demoHint = searchType === 'reportId' 
    ? 'Try: RPT-2024-001, RPT-2024-002, RPT-2024-003' 
    : 'Try: 9876543210, 9876543211, 9876543212'

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-16">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 text-sm font-medium rounded-full mb-4">
              <FiFileText className="inline mr-2" /> Reports
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-gray-900 mb-4">
              Test <span className="gradient-text">Report Portal</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Search, view, and download your pathology test reports instantly
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="section-padding">
        <div className="container-custom max-w-2xl">
          <motion.div 
            className="bg-white rounded-3xl p-6 lg:p-8 card-shadow-lg border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display font-bold text-xl text-gray-900 mb-6">Search Your Report</h2>

            {/* Search Type Toggle */}
            <div className="flex gap-2 mb-5">
              {[
                { key: 'reportId', label: 'Report ID' },
                { key: 'mobile', label: 'Mobile Number' },
              ].map(type => (
                <button
                  key={type.key}
                  onClick={() => { setSearchType(type.key); setSearchValue(''); setResults(null); setSearched(false) }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    searchType === type.key
                      ? 'gradient-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={searchType === 'reportId' ? 'Enter Report ID' : 'Enter Mobile Number'}
                  required
                  className="w-full pl-11 pr-4 py-4 rounded-xl border border-gray-200 focus:border-primary-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                />
              </div>
              <p className="text-xs text-gray-400"> Demo: {demoHint}</p>

              <button 
                type="submit"
                className="w-full py-3.5 gradient-primary text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all"
              >
                <FiSearch className="inline mr-2" /> Search Report
              </button>
            </form>
          </motion.div>

          {/* Results */}
          {searched && (
            <motion.div 
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {results && results.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-500">{results.length} report(s) found</p>
                  
                  {results.map(report => (
                    <div key={report.id} className="bg-white rounded-3xl p-6 card-shadow border border-gray-100">
                      {/* Report Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-display font-bold text-lg text-gray-900">{report.patientName}</h3>
                          <p className="text-sm text-gray-500">{report.age} yrs • {report.gender}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          report.status === 'Completed' 
                            ? 'bg-green-50 text-green-600' 
                            : 'bg-yellow-50 text-yellow-600'
                        }`}>
                          {report.status}
                        </span>
                      </div>

                      {/* Report Details */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-400">Report ID</p>
                          <p className="font-mono font-semibold text-sm text-primary-600">{report.id}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-400">Test Date</p>
                          <p className="font-semibold text-sm">{report.testDate}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-400">Doctor</p>
                          <p className="font-semibold text-sm">{report.doctorName}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3">
                          <p className="text-xs text-gray-400">Package</p>
                          <p className="font-semibold text-sm">{report.packageName}</p>
                        </div>
                      </div>

                      {/* Tests */}
                      <div className="mb-4">
                        <p className="text-xs text-gray-400 mb-2">Tests Included ({report.tests.length})</p>
                        <div className="flex flex-wrap gap-2">
                          {report.tests.map((test, i) => (
                            <span key={i} className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              test.result === 'Normal' ? 'bg-green-50 text-green-600' :
                              test.result === 'Pending' ? 'bg-gray-100 text-gray-500' :
                              test.result === 'Low' ? 'bg-red-50 text-red-600' :
                              'bg-orange-50 text-orange-600'
                            }`}>
                              {test.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                        <button 
                          onClick={() => { setSelectedReport(report); setShowPreview(true) }}
                          className="flex items-center gap-2 px-4 py-2 gradient-primary text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all"
                          disabled={report.status !== 'Completed'}
                        >
                          <FiEye /> View Report
                        </button>
                        <button 
                          onClick={() => alert('PDF download started! (Demo)')}
                          className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 text-sm font-medium rounded-xl hover:bg-primary-100 transition-all"
                          disabled={report.status !== 'Completed'}
                        >
                          <FiDownload /> Download PDF
                        </button>
                        <button 
                          onClick={() => window.print()}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-200 transition-all"
                          disabled={report.status !== 'Completed'}
                        >
                          <FiPrinter /> Print
                        </button>
                        <button 
                          onClick={() => alert('Report link copied! (Demo)')}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-200 transition-all"
                          disabled={report.status !== 'Completed'}
                        >
                          <FiShare2 /> Share
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-10 card-shadow border border-gray-100 text-center">
                  <div className="text-5xl mb-4">📄</div>
                  <h3 className="font-display font-semibold text-xl text-gray-900 mb-2">No Reports Found</h3>
                  <p className="text-gray-500 text-sm mb-4">
                    We couldn't find any reports matching your search. Please verify your details.
                  </p>
                  <p className="text-xs text-gray-400"> Demo: {demoHint}</p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </section>

      <ReportPreview 
        report={selectedReport} 
        isOpen={showPreview} 
        onClose={() => setShowPreview(false)} 
      />
    </>
  )
}
