import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchFilters from './components/SearchFilters'
import ProfileCard from './components/ProfileCard'
import FeaturesSection from './components/FeaturesSection'
import Footer from './components/Footer'

const profiles = [
  { name: 'Priya Sharma', age:26, location:'Hyderabad, India', profession:'Software Engineer', education:'B.Tech', imageUrl:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop' },
  { name: 'Ananya Reddy', age:24, location:'Bangalore, India', profession:'Doctor', education:'MBBS', imageUrl:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { name: 'Divya Patel', age:28, location:'Mumbai, India', profession:'Teacher', education:'M.Ed', imageUrl:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
  { name: 'Sneha Kumar', age:27, location:'Chennai, India', profession:'Marketing Manager', education:'MBA', imageUrl:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop' },
  { name: 'Kavya Singh', age:25, location:'Delhi, India', profession:'Architect', education:'B.Arch', imageUrl:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop' },
  { name: 'Meera Iyer', age:29, location:'Pune, India', profession:'Chartered Accountant', education:'CA', imageUrl:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
]

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <main className="container mx-auto px-4 py-8">
        <SearchFilters />
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Featured Profiles</h2>
          <p className="text-gray-600">Discover compatible matches handpicked for you</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((p,i) => <ProfileCard key={i} {...p} />)}
        </div>
      </main>
      <FeaturesSection />
      <Footer />
    </div>
  )
}
