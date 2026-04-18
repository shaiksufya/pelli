import React from 'react'
import { Heart, Facebook, Twitter, Instagram, Mail } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3"><Heart className="w-8 h-8 text-pink-600" /><span className="text-2xl font-bold text-pink-600">Pelli</span></div>
            <p className="text-sm text-gray-600">Your trusted partner in finding the perfect life companion.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600"><li>About Us</li><li>Success Stories</li></ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600"><li>Help Center</li><li>Safety Tips</li></ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Connect With Us</h4>
            <div className="flex gap-3 mb-4"><a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"><Facebook className="w-5 h-5" /></a></div>
            <p className="text-sm text-gray-600">contact@pelli.com</p>
          </div>
        </div>
        <div className="border-t pt-4 mt-6 text-center text-sm text-gray-500">© 2025 Pelli. All rights reserved.</div>
      </div>
    </footer>
  )
}
export default Footer
