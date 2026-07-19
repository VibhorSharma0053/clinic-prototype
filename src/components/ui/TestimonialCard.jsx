import React from 'react'
import { FiStar } from 'react-icons/fi'

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 card-shadow border border-gray-100 h-full flex flex-col">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            className={`${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`}
            size={16}
          />
        ))}
      </div>
      
      <p className="text-gray-600 text-sm leading-relaxed mb-6 italic flex-1">
        "{testimonial.review}"
      </p>

      <div className="flex items-center gap-3 mt-auto">
        <img 
          src={testimonial.photo} 
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
          loading="lazy"
        />
        <div>
          <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
          <p className="text-xs text-gray-400">{testimonial.service} • {testimonial.date}</p>
        </div>
      </div>
    </div>
  )
}
