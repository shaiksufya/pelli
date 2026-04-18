import React from 'react'
import { Heart, Search } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'

export const Hero = () => {
  return (
    <section className="relative min-h-[420px] flex items-center justify-center bg-gradient-to-br from-pink-600 to-pink-400 text-white">
      <div className="container text-center py-16">
        <div className="flex justify-center mb-6">
          <Heart className="w-16 h-16 animate-pulse" />
        </div>
        <h1 className="text-4xl font-bold">Find Your Perfect <span className="block">Life Partner</span></h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto">Trusted by thousands of families. Start your journey to happily ever after.</p>
        <div className="mt-8 flex gap-4 justify-center">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input placeholder="Search by name, location, profession..." className="pl-10 h-12" />
          </div>
          <Button size="lg" variant="secondary">Search Profiles</Button>
        </div>
      </div>
    </section>
  )
}
export default Hero
