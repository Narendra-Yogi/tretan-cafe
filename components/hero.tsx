"use client"

import Image from "next/image"
import { Coffee, ArrowDown } from "lucide-react"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center pt-20 sm:pt-0 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt="Tretan Cafe Interior"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay untuk kontras */}
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 sm:py-0 animate-in fade-in duration-1000">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Coffee className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400 drop-shadow-lg" />
          <span className="text-amber-400 text-lg sm:text-xl font-semibold tracking-widest uppercase drop-shadow-lg">Tretan Cafe</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 text-pretty leading-tight drop-shadow-2xl" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
          Ngopi Santai, <br className="hidden sm:block" />
          <span className="text-amber-400" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>Rasa Juara</span>
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-8 sm:mb-10 max-w-2xl mx-auto text-balance drop-shadow-lg" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
          Cozy place to enjoy premium coffee, delicious snacks, and unforgettable good vibes
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-amber-500 text-gray-900 font-bold rounded-full hover:bg-amber-400 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            <Coffee className="w-5 h-5" />
            Lihat Menu
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm bg-white/10"
          >
            Tentang Kami
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="flex flex-col items-center gap-2 text-white hover:text-amber-400 transition-colors drop-shadow-lg">
          <span className="text-xs uppercase tracking-widest" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>Scroll</span>
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  )
}
