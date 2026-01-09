"use client"

import { Facebook, Instagram, Twitter, Coffee, Heart, ArrowUp } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-coffee-950 text-cream-50 pt-16 pb-8 relative">
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-coffee-400 text-coffee-900 rounded-full flex items-center justify-center shadow-lg hover:bg-coffee-300 hover:scale-110 transition-all duration-300"
        aria-label="Back to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-coffee-400 rounded-xl flex items-center justify-center">
                <Coffee className="w-6 h-6 text-coffee-900" />
              </div>
              <h3 className="text-xl font-bold">Tretan Cafe</h3>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed mb-6">
              Ngopi santai, rasa juara. Tempat terbaik untuk menikmati kopi berkualitas dan suasana yang nyaman.
            </p>
            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-coffee-800 rounded-xl flex items-center justify-center hover:bg-coffee-400 hover:text-coffee-900 transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-coffee-800 rounded-xl flex items-center justify-center hover:bg-coffee-400 hover:text-coffee-900 transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-coffee-800 rounded-xl flex items-center justify-center hover:bg-coffee-400 hover:text-coffee-900 transition-all duration-300 transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 text-coffee-400">Navigasi</h4>
            <ul className="space-y-3">
              {[
                { href: "#home", label: "Home" },
                { href: "#about", label: "About" },
                { href: "#menu", label: "Menu" },
                { href: "#gallery", label: "Gallery" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-cream-300 hover:text-coffee-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-coffee-400 group-hover:w-4 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold mb-5 text-coffee-400">Jam Operasional</h4>
            <ul className="space-y-3 text-cream-300">
              <li className="flex justify-between">
                <span>Senin - Jumat</span>
                <span className="text-cream-100">07:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu - Minggu</span>
                <span className="text-cream-100">08:00 - 23:00</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-5 text-coffee-400">Kontak</h4>
            <ul className="space-y-3 text-cream-300">
              <li>Jl. Kopi No. 123</li>
              <li>Jakarta, Indonesia</li>
              <li className="pt-2">
                <a href="tel:+622112345678" className="hover:text-coffee-400 transition-colors">
                  +62 21 1234 5678
                </a>
              </li>
              <li>
                <a href="mailto:hello@tretancafe.com" className="hover:text-coffee-400 transition-colors">
                  hello@tretancafe.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-coffee-800 pt-8">
          <p className="text-center text-cream-400 text-sm flex items-center justify-center gap-2">
            © {currentYear} Tretan Cafe. Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Jakarta.
          </p>
        </div>
      </div>
    </footer>
  )
}
