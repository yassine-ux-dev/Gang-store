"use client"

import type React from "react"
import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"

interface Product {
  id: string
  name: string
  image: string
  price: number
  isNew?: boolean
  discount?: number
}

interface ProductCardProps {
  product: Product
  initialLiked?: boolean
  onProductClick?: (product: Product) => void
  onLikeToggle?: (productId: string, isLiked: boolean) => void
  onAddToCart?: (product: Product) => void
}

export default function ProductCardModernReact({
  product,
  initialLiked = false,
  onProductClick,
  onLikeToggle,
  onAddToCart,
}: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(initialLiked)

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const newLikedState = !isLiked
    setIsLiked(newLikedState)
    onLikeToggle?.(product.id, newLikedState)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onAddToCart?.(product)
  }

  const handleCardClick = () => {
    onProductClick?.(product)
  }

  return (
    <div className="group relative bg-white border-spacing-2 border-gray-500 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full">NEW</span>
        )}
        {product.discount && (
          <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">-{product.discount}%</span>
        )}
      </div>

      {/* Wishlist button */}
      <button
        onClick={handleLikeClick}
        className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
      >
        <Heart className={`w-4 h-4 transition-colors ${isLiked ? "text-red-500 fill-red-500" : "text-gray-600"}`} />
      </button>

      <div onClick={handleCardClick} className="cursor-pointer">
        <div className="relative aspect-square">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-gray-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              {product.discount && (
                <span className="text-sm text-gray-400 line-through">
                  {new Intl.NumberFormat("fr-FR", {
                    style: "currency",
                    currency: "EUR",
                  }).format(product.price)}
                </span>
              )}
              <span className="text-xl font-semibold text-gray-900">
                {new Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "EUR",
                }).format(product.discount ? product.price * (1 - product.discount / 100) : product.price)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="p-2 bg-gray-900 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-800"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
