"use client"

interface MenuItem {
  id: number
  category: string
  name: string
  description: string
  price: string
}

interface MenuCardProps {
  item: MenuItem
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <div className="bg-cream-50 rounded-xl shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="h-48 sm:h-56 bg-gradient-to-br from-coffee-400 to-coffee-500 relative overflow-hidden">
        <img
          src={`/.jpg?height=224&width=300&query=${item.name} ${item.category}`}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl font-bold text-coffee-900 mb-2">{item.name}</h3>
        <p className="text-sm sm:text-base text-coffee-600 mb-4 line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-coffee-400 font-bold text-base sm:text-lg">{item.price}</span>
          <button className="px-3 sm:px-4 py-1 sm:py-2 bg-coffee-400 text-coffee-900 rounded-lg font-medium hover:bg-coffee-300 transition-colors duration-300 text-xs sm:text-sm">
            Order
          </button>
        </div>
      </div>
    </div>
  )
}
