"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Coffee, Leaf, Cookie } from "lucide-react"

interface MenuItem {
  id: number
  category: string
  name: string
  description: string
  price: string
  image: string
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    category: "Coffee",
    name: "Espresso",
    description: "Rich and bold espresso shot with perfect crema",
    price: "Rp 15.000",
    image: "/espresso.png",
  },
  {
    id: 2,
    category: "Coffee",
    name: "Americano",
    description: "Smooth and crispy black coffee",
    price: "Rp 18.000",
    image: "/americano.png",
  },
  {
    id: 3,
    category: "Coffee",
    name: "Cappuccino",
    description: "Creamy foam with aromatic espresso",
    price: "Rp 22.000",
    image: "/cappuccino.png",
  },
  {
    id: 4,
    category: "Coffee",
    name: "Latte",
    description: "Smooth steamed milk with gentle espresso",
    price: "Rp 22.000",
    image: "/latte.png",
  },
  {
    id: 5,
    category: "Non-Coffee",
    name: "Iced Tea",
    description: "Fresh and refreshing with lemon",
    price: "Rp 12.000",
    image: "/iced-tea.png",
  },
  {
    id: 6,
    category: "Non-Coffee",
    name: "Hot Chocolate",
    description: "Warm, rich and comforting",
    price: "Rp 20.000",
    image: "/chocolate.png",
  },
  {
    id: 7,
    category: "Snacks",
    name: "Croissant",
    description: "Buttery, flaky and golden",
    price: "Rp 18.000",
    image: "/croissant.png",
  },
  {
    id: 8,
    category: "Snacks",
    name: "Sandwich",
    description: "Fresh gourmet sandwich",
    price: "Rp 25.000",
    image: "/sandwich.png",
  },
]

const categoryIcons = {
  "Coffee": Coffee,
  "Non-Coffee": Leaf,
  "Snacks": Cookie,
}

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("Coffee")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    const section = document.getElementById("menu")
    if (section) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const categories = ["Coffee", "Non-Coffee", "Snacks"] as const
  const filtered = menuItems.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="menu"
      className={`py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream-100 transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900 mb-4 sm:mb-6 text-center">
          Menu Kami
        </h2>
        <p className="text-center text-coffee-700 mb-8 sm:mb-12 text-sm sm:text-base max-w-2xl mx-auto">
          Pilihan kopi dan makanan terbaik yang disiapkan dengan cinta untuk Anda
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-14">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat]
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === cat
                    ? "bg-coffee-700 text-cream-50 shadow-lg"
                    : "bg-cream-50 text-coffee-700 hover:bg-cream-200 border border-coffee-200"
                }`}
              >
                <Icon className="w-5 h-5" />
                {cat}
              </button>
            )
          })}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className="bg-cream-50 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-coffee-400 text-coffee-900 px-3 py-1 rounded-full text-sm font-bold">
                  {item.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-coffee-900 mb-2">{item.name}</h3>
                <p className="text-coffee-600 text-sm mb-4">{item.description}</p>
                <button className="w-full py-3 bg-coffee-700 text-cream-50 rounded-xl font-medium hover:bg-coffee-600 transition-colors duration-300">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
