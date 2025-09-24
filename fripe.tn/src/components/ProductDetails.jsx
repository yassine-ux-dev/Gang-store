"use client";

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useGetProductDetailsQuery } from "../api/productApiSice";
import { useCartStore } from "./useCartStore";
import { useAuthStore } from "../store/authStore";
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Plus,
  Minus,
  ShoppingCart,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const ProductDetails = () => {
  const { id: productId } = useParams();
  const [qty, setQty] = useState(1);
  const { addToCart } = useCartStore();
  const user = useAuthStore((state) => state.user);
  const backendBaseUrl = "http://localhost:3000";
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const {
    data: product,
    isLoading,
    error,
  } = useGetProductDetailsQuery(productId);
  // Mock product data for demo

  const addToCartHandler = async () => {
    await addToCart(product, qty);
  };

  const handleBack = () => {
    navigate("/");
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const shareProduct = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Product link copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <div className=" backdrop-blur-lg   sticky top-10 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="group flex items-center gap-3 px-4 py-2 rounded-xl text-gray-600 hover:text-gray-900  transition-all duration-300 border border-transparent hover:border-gray-200"
            >
              <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="font-medium">Back to Products</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={shareProduct}
                className="p-3 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 border border-gray-200 hover:border-blue-200"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={toggleWishlist}
                className={`p-3 rounded-xl transition-all duration-300 border ${
                  isWishlisted
                    ? "text-red-600 bg-red-50 border-red-200"
                    : "text-gray-600 hover:text-red-600 hover:bg-red-50 border-gray-200 hover:border-red-200"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative w-full h-full aspect-square bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50 group">
              <img
                src={
                  product
                    ? `${backendBaseUrl}${product.image}`
                    : "/placeholder.svg"
                }
                alt={product ? product.name : "Product"}
                className="flex w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Sale Badge */}
              {product?.originalPrice && (
                <div className="absolute top-6 left-6 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  Save ${(product.originalPrice - product.price).toFixed(0)}
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product?.images &&
                product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index
                        ? "border-blue-500 shadow-lg scale-105"
                        : "border-gray-200 hover:border-gray-300 hover:scale-102"
                    }`}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              {product?.brand && (
                <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
                  <span className="bg-blue-100 px-3 py-1 rounded-full">
                    {product.brand}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span>{product.category || "Category"}</span>
                </div>
              )}

              <h1 className="text-4xl font-bold text-gray-900 leading-tight">
                {product ? product.name : "Loading..."}
              </h1>

              {/* Rating */}
              {product?.rating && (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-lg font-semibold text-gray-900">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-gray-500">
                    ({product.numReviews || 0} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-gray-900">
                  ${product ? product.price : "0.00"}
                </span>
                {product?.originalPrice && (
                  <span className="text-2xl text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product?.originalPrice && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    % OFF
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed">
                {product ? product.description : "Loading description..."}
              </p>
            </div>

            {/* Features */}
            {product?.features && product.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900">
                  Key Features
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-2">
                {product && product.countInStock > 0 ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-700 font-medium">
                      In Stock ({product.countInStock} available)
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <span className="text-red-700 font-medium">
                      Out of Stock
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">
                  Added{" "}
                  {product?.createdAt
                    ? new Date(product.createdAt).toLocaleDateString()
                    : "Recently"}
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            {product && product.countInStock > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Quantity
                </h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      className="p-3 hover:bg-gray-100 transition-colors duration-200"
                      disabled={qty <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 py-3 text-lg font-semibold bg-gray-50 min-w-[80px] text-center">
                      {qty}
                    </span>
                    <button
                      onClick={() =>
                        setQty((prev) =>
                          Math.min(product.countInStock, prev + 1)
                        )
                      }
                      className="p-3 hover:bg-gray-100 transition-colors duration-200"
                      disabled={qty >= product.countInStock}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-gray-600">
                    Total:{" "}
                    <span className="font-bold text-gray-900">
                      ${(product.price * qty).toFixed(2)}
                    </span>
                  </span>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={addToCartHandler}
              disabled={!product || product.countInStock === 0}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-black py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" />
              {!product || product.countInStock === 0
                ? "Out of Stock"
                : "Add to Cart"}
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center space-y-2">
                <div className="bg-blue-100 p-3 rounded-xl mx-auto w-fit">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    Free Shipping
                  </p>
                  <p className="text-xs text-gray-600">On orders over $50</p>
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-green-100 p-3 rounded-xl mx-auto w-fit">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    2 Year Warranty
                  </p>
                  <p className="text-xs text-gray-600">Full coverage</p>
                </div>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-purple-100 p-3 rounded-xl mx-auto w-fit">
                  <RotateCcw className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    30-Day Returns
                  </p>
                  <p className="text-xs text-gray-600">Hassle-free</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {product?.specifications &&
          Object.keys(product.specifications).length > 0 && (
            <div className="mt-16 bg-white rounded-3xl p-8 shadow-lg border border-gray-200/50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0"
                  >
                    <span className="font-medium text-gray-700">{key}</span>
                    <span className="text-gray-900 font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

export default ProductDetails;
