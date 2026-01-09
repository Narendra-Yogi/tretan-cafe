"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ZoomIn } from "lucide-react"

const galleryImages = [
  { id: 1, src: "/cafe-interior.png", title: "Suasana Interior" },
  { id: 2, src: "/gallery-latte-art.png", title: "Latte Art" },
  { id: 3, src: "/gallery-beans.png", title: "Premium Beans" },
  { id: 4, src: "/gallery-seating.png", title: "Area Duduk" },
  { id: 5, src: "/gallery-espresso-machine.png", title: "Espresso Machine" },
  { id: 6, src: "/gallery-pastries.png", title: "Pastries & Snacks" },
]

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    const section = document.getElementById("gallery")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="gallery"
      className={`py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream-50 transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900 mb-4 sm:mb-6 text-center">
          Galeri Kami
        </h2>
        <p className="text-center text-coffee-700 mb-12 sm:mb-16 text-sm sm:text-base max-w-2xl mx-auto">
          Lihat suasana hangat dan koleksi terbaik kami
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:scale-[1.02]`}
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => setSelectedImage(image.id)}
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 via-coffee-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-6">
                <div className="w-12 h-12 bg-coffee-400 rounded-full flex items-center justify-center mb-3 transform scale-0 group-hover:scale-100 transition-transform duration-500">
                  <ZoomIn className="w-6 h-6 text-coffee-900" />
                </div>
                <span className="text-cream-50 font-medium text-lg">{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full h-[80vh]">
            <Image
              src={galleryImages.find(img => img.id === selectedImage)?.src || ""}
              alt="Gallery image"
              fill
              className="object-contain"
            />
          </div>
          <button 
            className="absolute top-6 right-6 text-cream-50 hover:text-coffee-400 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
