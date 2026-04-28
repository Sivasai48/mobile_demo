"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"

const accessories = [
  {
    id: 1,
    name: "AirPods Pro 2",
    category: "Earbuds",
    price: 24900,
    originalPrice: 26900,
    image: "🎧",
  },
  {
    id: 2,
    name: "Samsung Galaxy Buds3 Pro",
    category: "Earbuds",
    price: 19999,
    originalPrice: 22999,
    image: "🎧",
  },
  {
    id: 3,
    name: "Apple 20W Charger",
    category: "Charger",
    price: 1900,
    originalPrice: 2100,
    image: "🔌",
  },
  {
    id: 4,
    name: "65W Fast Charger",
    category: "Charger",
    price: 2499,
    originalPrice: 2999,
    image: "🔌",
  },
  {
    id: 5,
    name: "iPhone 16 Pro Case",
    category: "Case",
    price: 1499,
    originalPrice: 1999,
    image: "📦",
  },
  {
    id: 6,
    name: "Galaxy S25 Ultra Case",
    category: "Case",
    price: 1299,
    originalPrice: 1799,
    image: "📦",
  },
  {
    id: 7,
    name: "Tempered Glass Screen",
    category: "Protection",
    price: 499,
    originalPrice: 799,
    image: "🛡️",
  },
  {
    id: 8,
    name: "Wireless Power Bank",
    category: "Charger",
    price: 3499,
    originalPrice: 4299,
    image: "🔋",
  },
]

export function Accessories() {
  return (
    <section id="accessories" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Mobile <span className="text-primary">Accessories</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete your smartphone experience with our premium accessories.
            Cases, chargers, earbuds, and more.
          </p>
        </div>

        {/* Accessories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {accessories.map((item) => (
            <div
              key={item.id}
              className="group bg-gradient-to-br from-muted/30 to-muted/50 rounded-2xl p-4 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center mb-4 relative overflow-hidden">
                <span className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
                  {item.image}
                </span>
              </div>

              {/* Category Badge */}
              <Badge
                variant="secondary"
                className="mb-2 text-xs bg-primary/10 text-primary hover:bg-primary/10"
              >
                {item.category}
              </Badge>

              {/* Name */}
              <h3 className="font-semibold text-foreground text-sm mb-2 line-clamp-1">
                {item.name}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-lg font-bold text-foreground">
                  ₹{item.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground line-through">
                  ₹{item.originalPrice.toLocaleString()}
                </span>
              </div>

              {/* Add to Cart */}
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-xs"
              >
                <ShoppingCart className="w-3 h-3 mr-1" />
                Add to Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
