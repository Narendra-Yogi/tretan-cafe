"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { CheckCircle, Award, Heart, Leaf } from "lucide-react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const section = document.getElementById("about")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: Award, text: "Kopi premium dari biji pilihan" },
    { icon: Heart, text: "Suasana santai dan nyaman" },
    { icon: Leaf, text: "Camilan lezat dan segar" },
  ]

  return (
    <section
      id="about"
      className={`py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream-50 transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900 mb-6 sm:mb-8 text-center">
          Tentang Kami
        </h2>
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Image */}
          <div className="relative h-64 sm:h-96 rounded-2xl shadow-2xl overflow-hidden group">
            <Image
              src="/cafe-interior.png"
              alt="Tretan Cafe interior"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/50 to-transparent"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-base sm:text-lg text-coffee-800 leading-relaxed">
              <span className="text-coffee-400 font-bold text-2xl">"</span>
              Tretan Cafe adalah tempat nyaman untuk menikmati kopi berkualitas tinggi dan berbagi cerita dengan teman.
              Kami percaya bahwa setiap cangkir kopi adalah pengalaman yang istimewa.
            </p>
            <p className="text-base sm:text-lg text-coffee-800 leading-relaxed">
              Dengan suasana yang hangat dan staf yang ramah, kami berkomitmen untuk memberikan layanan terbaik dan
              menciptakan kenangan indah bagi setiap pengunjung.
              <span className="text-coffee-400 font-bold text-2xl">"</span>
            </p>
            <div className="pt-4 space-y-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 bg-cream-100 rounded-xl hover:bg-cream-200 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-coffee-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-coffee-900" />
                  </div>
                  <span className="text-coffee-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
