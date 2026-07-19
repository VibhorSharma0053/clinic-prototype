import React from 'react'

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl p-6 card-shadow border border-gray-100 animate-pulse">
      <div className="w-12 h-12 bg-gray-200 rounded-2xl mb-4" />
      <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-100 rounded w-full mb-1" />
      <div className="h-4 bg-gray-100 rounded w-2/3 mb-4" />
      <div className="flex gap-4 mb-4">
        <div className="h-4 bg-gray-100 rounded w-20" />
        <div className="h-4 bg-gray-100 rounded w-16" />
      </div>
      <div className="h-10 bg-gray-200 rounded-xl" />
    </div>
  )
}

export function SkeletonDoctor() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden card-shadow border border-gray-100 animate-pulse">
      <div className="h-64 bg-gray-200" />
      <div className="p-6">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-4 bg-gray-100 rounded w-1/2 mb-4" />
        <div className="h-4 bg-gray-100 rounded w-full mb-2" />
        <div className="h-10 bg-gray-200 rounded-xl mt-4" />
      </div>
    </div>
  )
}
