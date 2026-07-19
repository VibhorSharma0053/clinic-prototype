import React from 'react'
import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FeaturedServices from '../components/home/FeaturedServices'
import HealthPackagesPreview from '../components/home/HealthPackagesPreview'
import TestimonialsCarousel from '../components/home/TestimonialsCarousel'
import FAQSection from '../components/home/FAQSection'
import ContactSection from '../components/home/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhyChooseUs />
      <FeaturedServices />
      <HealthPackagesPreview />
      <TestimonialsCarousel />
      <FAQSection limit={5} />
      <ContactSection />
    </>
  )
}
