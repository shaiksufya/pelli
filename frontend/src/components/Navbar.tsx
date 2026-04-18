import React from 'react'
import { Heart, Menu, User } from 'lucide-react'
import { Button } from './ui/button'

export const Navbar = () => {
  const navItems = ['Home','Search','Success Stories','Pricing','About']
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <Heart className="w-8 h-8 text-pink-600" />
          <span className="text-2xl font-bold text-pink-600">Pelli</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map(i=> <a key={i} href="#" className="text-sm text-gray-700 hover:text-pink-600">{i}</a>)}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost"><User className="w-4 h-4 mr-2" />Login</Button>
          <Button>Register Free</Button>
        </div>
      </div>
    </nav>
  )
}
export default Navbar
