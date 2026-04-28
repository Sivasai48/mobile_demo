"use client"

import { useState } from "react"
import { Heart, Star, ShoppingCart, X, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const brands = ["All", "Apple", "Samsung", "Vivo", "OPPO"]

interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  colors: string[]
  specs: {
    display: string
    processor: string
    camera: string
    battery: string
    storage: string
    ram: string
  }
  inStock: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 144900,
    originalPrice: 159900,
    rating: 4.9,
    reviews: 2847,
    image: "/phones/iphone-16-pro-max.jpg",
    colors: ["#1a1a1a", "#f5f5dc", "#4a4a4a", "#e8e8e8"],
    specs: {
      display: "6.9-inch Super Retina XDR",
      processor: "A18 Pro Bionic",
      camera: "48MP + 12MP + 12MP",
      battery: "4685 mAh",
      storage: "256GB / 512GB / 1TB",
      ram: "8GB",
    },
    inStock: true,
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    price: 134999,
    originalPrice: 149999,
    rating: 4.8,
    reviews: 1923,
    image: "/phones/samsung-s25-ultra.jpg",
    colors: ["#1a1a1a", "#fffaf0", "#6b7280", "#eab308"],
    specs: {
      display: "6.8-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 4",
      camera: "200MP + 12MP + 50MP + 10MP",
      battery: "5000 mAh",
      storage: "256GB / 512GB / 1TB",
      ram: "12GB",
    },
    inStock: true,
  },
  {
    id: 3,
    name: "Vivo X200 Pro",
    brand: "Vivo",
    price: 89999,
    originalPrice: 99999,
    rating: 4.7,
    reviews: 856,
    image: "/phones/vivo-x200-pro.jpg",
    colors: ["#1a1a1a", "#0ea5e9", "#f5f5dc"],
    specs: {
      display: "6.78-inch LTPO AMOLED",
      processor: "MediaTek Dimensity 9400",
      camera: "50MP + 50MP + 200MP",
      battery: "6000 mAh",
      storage: "256GB / 512GB",
      ram: "16GB",
    },
    inStock: true,
  },
  {
    id: 4,
    name: "OPPO Find X8 Pro",
    brand: "OPPO",
    price: 99999,
    originalPrice: 109999,
    rating: 4.6,
    reviews: 634,
    image: "/phones/oppo-find-x8-pro.jpg",
    colors: ["#1a1a1a", "#e8e8e8"],
    specs: {
      display: "6.78-inch LTPO AMOLED",
      processor: "MediaTek Dimensity 9400",
      camera: "50MP + 50MP + 50MP",
      battery: "5910 mAh",
      storage: "256GB / 512GB",
      ram: "16GB",
    },
    inStock: true,
  },
  {
    id: 5,
    name: "iPhone 16",
    brand: "Apple",
    price: 79900,
    originalPrice: 89900,
    rating: 4.8,
    reviews: 1456,
    image: "/phones/iphone-16.jpg",
    colors: ["#1a1a1a", "#f5f5dc", "#ec4899", "#3b82f6", "#22c55e"],
    specs: {
      display: "6.1-inch Super Retina XDR",
      processor: "A18 Bionic",
      camera: "48MP + 12MP",
      battery: "3561 mAh",
      storage: "128GB / 256GB / 512GB",
      ram: "8GB",
    },
    inStock: true,
  },
  {
    id: 6,
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    price: 39999,
    originalPrice: 44999,
    rating: 4.5,
    reviews: 2134,
    image: "/phones/samsung-a55.jpg",
    colors: ["#1a1a1a", "#6366f1", "#f0abfc", "#fde047"],
    specs: {
      display: "6.6-inch Super AMOLED",
      processor: "Exynos 1480",
      camera: "50MP + 12MP + 5MP",
      battery: "5000 mAh",
      storage: "128GB / 256GB",
      ram: "8GB / 12GB",
    },
    inStock: true,
  },
  {
    id: 7,
    name: "Vivo V40 Pro",
    brand: "Vivo",
    price: 49999,
    originalPrice: 54999,
    rating: 4.4,
    reviews: 567,
    image: "/phones/vivo-v40-pro.jpg",
    colors: ["#1a1a1a", "#9333ea", "#f472b6"],
    specs: {
      display: "6.78-inch AMOLED",
      processor: "MediaTek Dimensity 9200+",
      camera: "50MP + 50MP",
      battery: "5500 mAh",
      storage: "256GB / 512GB",
      ram: "8GB / 12GB",
    },
    inStock: false,
  },
  {
    id: 8,
    name: "OPPO Reno 12 Pro",
    brand: "OPPO",
    price: 36999,
    originalPrice: 42999,
    rating: 4.3,
    reviews: 423,
    image: "/phones/oppo-reno-12-pro.jpg",
    colors: ["#1a1a1a", "#f5f5dc", "#7c3aed"],
    specs: {
      display: "6.7-inch AMOLED",
      processor: "MediaTek Dimensity 7300",
      camera: "50MP + 50MP + 8MP",
      battery: "5000 mAh",
      storage: "256GB / 512GB",
      ram: "12GB",
    },
    inStock: true,
  },
]

function ProductCard({
  product,
  isExpanded,
  onToggle,
  isFavorite,
  onToggleFavorite,
}: {
  product: Product
  isExpanded: boolean
  onToggle: () => void
  isFavorite: boolean
  onToggleFavorite: () => void
}) {
  const [selectedColor, setSelectedColor] = useState(0)
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-border overflow-hidden transition-all duration-500",
        isExpanded
          ? "col-span-full shadow-2xl ring-2 ring-primary/20"
          : "hover:shadow-xl hover:-translate-y-1 cursor-pointer"
      )}
    >
      {!isExpanded ? (
        // Collapsed Card View
        <div onClick={onToggle} className="p-4">
          {/* Brand Badge & Favorite */}
          <div className="flex items-center justify-between mb-3">
            <Badge
              variant="secondary"
              className="text-xs font-medium bg-primary/10 text-primary hover:bg-primary/10"
            >
              {product.brand}
            </Badge>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite()
              }}
              className={cn(
                "p-2 rounded-full transition-colors",
                isFavorite
                  ? "bg-red-100 text-red-500"
                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
              )}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart
                className={cn("w-4 h-4", isFavorite && "fill-current")}
              />
            </button>
          </div>

          {/* Product Image */}
          <div className="aspect-square bg-gradient-to-br from-muted/50 to-muted rounded-xl flex items-center justify-center mb-4 relative overflow-hidden group p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <span className="text-sm font-medium text-muted-foreground">
                  Out of Stock
                </span>
              </div>
            )}
            {discount > 0 && (
              <div className="absolute top-2 left-2 px-2 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-md">
                {discount}% OFF
              </div>
            )}
          </div>

          {/* Product Info */}
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-foreground">
              {product.rating}
            </span>
            <span className="text-xs text-muted-foreground">
              ({product.reviews.toLocaleString()})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-bold text-foreground">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          </div>

          {/* Quick Buy Button */}
          <Button
            className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
            onClick={(e) => {
              e.stopPropagation()
              onToggle()
            }}
            disabled={!product.inStock}
          >
            Quick Buy
          </Button>
        </div>
      ) : (
        // Expanded Detail View
        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Image */}
            <div className="relative">
              <button
                onClick={onToggle}
                className="absolute top-0 right-0 md:-right-2 md:-top-2 p-2 bg-muted hover:bg-muted/80 rounded-full z-10 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              <div className="aspect-square bg-gradient-to-br from-primary/5 via-white to-accent/5 rounded-2xl flex items-center justify-center relative overflow-hidden p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 animate-pulse" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain relative z-10 drop-shadow-lg"
                />
              </div>

              {/* Color Options */}
              <div className="flex items-center gap-3 mt-4">
                <span className="text-sm text-muted-foreground">Color:</span>
                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(index)}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all",
                        selectedColor === index
                          ? "border-primary scale-110"
                          : "border-border hover:border-primary/50"
                      )}
                      style={{ backgroundColor: color }}
                      aria-label={`Select color ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Details */}
            <div>
              <Badge
                variant="secondary"
                className="mb-3 bg-primary/10 text-primary hover:bg-primary/10"
              >
                {product.brand}
              </Badge>

              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">
                    {product.rating}
                  </span>
                </div>
                <span className="text-muted-foreground">
                  ({product.reviews.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price Breakdown */}
              <div className="p-4 bg-muted/50 rounded-xl mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-foreground">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <Badge className="bg-accent text-accent-foreground">
                    {discount}% OFF
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  EMI from ₹{Math.round(product.price / 12).toLocaleString()}
                  /month
                </p>
              </div>

              {/* Specifications */}
              <div className="space-y-3 mb-6">
                <h4 className="font-semibold text-foreground">Specifications</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Display: </span>
                      <span className="text-foreground">
                        {product.specs.display}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Processor: </span>
                      <span className="text-foreground">
                        {product.specs.processor}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Camera: </span>
                      <span className="text-foreground">
                        {product.specs.camera}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Battery: </span>
                      <span className="text-foreground">
                        {product.specs.battery}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">Storage: </span>
                      <span className="text-foreground">
                        {product.specs.storage}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <div>
                      <span className="text-muted-foreground">RAM: </span>
                      <span className="text-foreground">
                        {product.specs.ram}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg"
                  disabled={!product.inStock}
                >
                  Buy Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1 border-2"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleFavorite()
                  }}
                  className={cn(
                    "border-2",
                    isFavorite && "bg-red-50 border-red-200 text-red-500"
                  )}
                >
                  <Heart
                    className={cn(
                      "w-5 h-5",
                      isFavorite && "fill-current"
                    )}
                  />
                </Button>
              </div>

              {!product.inStock && (
                <p className="mt-4 text-sm text-muted-foreground text-center">
                  This product is currently out of stock. We&apos;ll notify you when
                  it&apos;s available.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function ProductsGrid() {
  const [selectedBrand, setSelectedBrand] = useState("All")
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])

  const filteredProducts =
    selectedBrand === "All"
      ? products
      : products.filter((p) => p.brand === selectedBrand)

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    )
  }

  return (
    <section id="products" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Products</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our wide range of smartphones from top brands. Click on any
            product to see full details and specifications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => {
                setSelectedBrand(brand)
                setExpandedProduct(null)
              }}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                selectedBrand === brand
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-white text-muted-foreground hover:bg-muted border border-border"
              )}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isExpanded={expandedProduct === product.id}
              onToggle={() =>
                setExpandedProduct(
                  expandedProduct === product.id ? null : product.id
                )
              }
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={() => toggleFavorite(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
