"use client"

import { useState } from "react"
import { Menu, X, Coffee } from "lucide-react"

interface NavbarProps {
  isScrolled: boolean
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-gray-900/95 backdrop-blur-md shadow-xl" 
          : "bg-black/50 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
              <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-bold text-xl block leading-tight drop-shadow-lg">Tretan</span>
              <span className="text-amber-400 text-xs font-medium tracking-widest uppercase">Cafe</span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white hover:text-amber-400 transition-all duration-300 text-sm lg:text-base relative px-4 py-2 rounded-lg hover:bg-white/10 group font-medium drop-shadow-md"
                style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2.5 bg-amber-500 text-gray-900 font-bold rounded-full hover:bg-amber-400 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Reservasi
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:bg-white/20 rounded-xl transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gray-900/95 backdrop-blur-md border-t border-gray-700 rounded-b-2xl">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-white hover:text-amber-400 hover:bg-white/10 px-4 py-3 rounded-xl transition-all duration-300 font-medium"
                >
                  <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-center mt-4 px-5 py-3 bg-amber-500 text-gray-900 font-bold rounded-xl hover:bg-amber-400 transition-colors"
              >
                Reservasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
