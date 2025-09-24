"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import HeartIcon from "./HeartIcon";
const backendBaseUrl = "http://localhost:3000";
import { useCartStore } from "../src/components/useCartStore";

const Product = ({ product }) => {
  const { addToCart } = useCartStore();
  const [qty, setQty] = useState(1);

  const [isHovered, setIsHovered] = useState(false);
  const addToCartHandler = async () => {
    await addToCart(product, qty);
  };
  return (
    <div className="container mx-auto">
      <div
        className="group relative flex flex-col border rounded-lg shadow-sm bg-white hover:shadow-xl transition-all duration-300 ease-in-out overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container with Hover Effects */}
        <div className="relative overflow-hidden">
          <img
            src={`${backendBaseUrl}${product.image}`}
            alt={product.name}
            className="w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            style={{ height: "440px" }}
          />

          {/* Hover Overlay with Product Details */}
          <div
            className={`absolute inset-0 bg-zinc-500/50 backdrop-blur-sm transition-all duration-300 ease-in-out ${
              isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-6">
              {/* Product Details */}
              <div className="text-center mb-6 transform transition-all duration-300 ease-in-out">
                <h3 className="text-lg font-bold mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm opacity-90 mb-3 line-clamp-3">
                  {product.description ||
                    "Premium quality product with excellent craftsmanship and attention to detail."}
                </p>

                {/* Rating */}
                <div className="flex items-center justify-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < (product.rating || 4)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-400"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm">
                      ({product.numReviews || 24})
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-2xl font-bold text-green-400 mb-4">
                  ${product.price.toFixed(2)}
                  {product.originalPrice && (
                    <span className="text-sm text-gray-300 line-through ml-2">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Available Sizes/Colors */}
                {/* {product.sizes && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-300 mb-2">
                      Available Sizes:
                    </p>
                    <div className="flex justify-center gap-2">
                      {product.sizes.slice(0, 4).map((size, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-white bg-opacity-20 rounded text-xs"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )} */}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 transform transition-all duration-300 ease-in-out">
                <button
                  onClick={addToCartHandler}
                  className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 text-sm font-medium"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product._id}`}
                  className="flex items-center gap-2 bg-transparent border border-white text-white px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-200 text-sm font-medium"
                >
                  <Eye size={16} />
                  Quick View
                </Link>
              </div>
            </div>
          </div>

          {/* Heart Icon - Positioned on the image */}
          <div className="absolute top-4 right-4 z-20 transform transition-all duration-300 ease-in-out group-hover:scale-125">
            <HeartIcon product={product} />
          </div>

          {/* Sale Badge */}
          {product.onSale && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              SALE
            </div>
          )}
        </div>

        {/* Product Details (Always Visible) */}
      </div>
    </div>
  );
};

export default Product;
