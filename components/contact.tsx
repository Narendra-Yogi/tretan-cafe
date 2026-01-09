"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { MapPin, Clock, MessageCircle, Phone, Mail } from "lucide-react"

export default function Contact() {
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

    const section = document.getElementById("contact")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat",
      content: ["Jl. Kopi No. 123", "Jakarta, Indonesia"],
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: ["Senin - Jumat: 07:00 - 22:00", "Sabtu - Minggu: 08:00 - 23:00"],
    },
    {
      icon: Phone,
      title: "Telepon",
      content: ["+62 21 1234 5678"],
      link: "tel:+622112345678",
    },
  ]

  return (
    <section
      id="contact"
      className={`py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-coffee-900 transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 mb-4 sm:mb-6 text-center">
          Hubungi Kami
        </h2>
        <p className="text-center text-cream-200 mb-12 sm:mb-16 text-sm sm:text-base max-w-2xl mx-auto">
          Kunjungi kami atau hubungi untuk informasi lebih lanjut. Kami senang mendengar dari Anda!
        </p>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-coffee-800/50 backdrop-blur-sm p-6 rounded-2xl hover:bg-coffee-800 transition-all duration-300 transform hover:-translate-y-1 group border border-coffee-700/50"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-coffee-400 to-coffee-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <info.icon className="w-7 h-7 text-coffee-900" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-cream-50 mb-2">{info.title}</h3>
                    {info.content.map((line, i) => (
                      info.link ? (
                        <a key={i} href={info.link} className="block text-cream-200 hover:text-coffee-400 transition-colors">
                          {line}
                        </a>
                      ) : (
                        <p key={i} className="text-cream-200">{line}</p>
                      )
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Chat via WhatsApp
            </a>
          </div>

          {/* Map */}
          <div className="relative h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="/cafe-map.png"
              alt="Lokasi Tretan Cafe"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-coffee-400 text-coffee-900 font-bold rounded-xl hover:bg-coffee-300 transition-colors"
              >
                <MapPin className="w-5 h-5" />
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
