import React from 'react'
import { Shield, Users, Heart, Star } from 'lucide-react'

export const FeaturesSection = () => {
  const features = [
    { icon: Shield, title: '100% Verified Profiles', description: 'All profiles are verified with document checks for your safety and trust.' },
    { icon: Users, title: 'Millions of Profiles', description: 'Browse through millions of profiles to find your perfect match.' },
    { icon: Heart, title: 'Success Stories', description: 'Join thousands of happy couples who found their soulmate here.' },
    { icon: Star, title: 'Premium Matching', description: 'Advanced algorithms to suggest the most compatible matches for you.' },
  ]
  return (
    <section className="py-12">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Why Choose Us?</h2>
          <p className="text-gray-600">We make finding your life partner simple, safe, and successful</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-6 rounded shadow text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-pink-50 mb-4"><f.icon className="w-6 h-6 text-pink-600" /></div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default FeaturesSection
