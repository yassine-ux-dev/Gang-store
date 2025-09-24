import React, { useState } from "react";
import { useAuthStore } from "../../src/store/authStore";
import { useCartStore } from "./useCartStore"; // ✅ import your cart store
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowLeft,
  CheckCircle,
  Loader2,
  Package,
  Truck,
  Shield,
} from "lucide-react";
import axios from "./axios";
const PlaceOrder = () => {
  const user = useAuthStore((state) => state.user);
  const cart = useCartStore((state) => state.cart); // ✅ get cart items
  const clearCart = useCartStore((state) => state.clearCart); // ✅ get clearCart action
  const removeFromCart = useCartStore((state) => state.removeFromCart); // ✅ get removeFromCart action
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    email: "",
    phone: "",
  });

  // Calculate total amount
  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart || cart.length === 0) {
      console.error("Cart is empty!");
      alert("Your cart is empty!");
      return;
    }

    console.log("Submitting order with cart:", cart);

    const products = cart.map((item) => ({
      product: item._id, // ✅ product id from cart item
      quantity: item.quantity,
      price: item.price,
    }));

    const orderData = {
      user: user._id,
      products,
      totalAmount: products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      ),
      ...formData, // include delivery info if you want to store it
    };

    console.log("Order data:", orderData);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      console.log("Order saved successfully:", data);

      // Clear cart from backend first using store functions
      try {
        console.log("Clearing cart from backend...");
        // Remove each item from backend using store function
        for (const item of cart) {
          await removeFromCart(item._id);
        }
        console.log("Cart cleared from backend");
      } catch (backendError) {
        console.error("Failed to clear cart from backend:", backendError);
        // Continue with local clearing even if backend fails
      }

      // Clear cart locally
      clearCart();
      localStorage.removeItem("cart-storage");
      console.log("Cart cleared locally after order");

      // Navigate to orders page
      navigate("/myorders");
      alert("Order placed successfully!");
    } catch (err) {
      console.error("Order failed:", err);
      alert("Failed to place order: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gray-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gray-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Order Summary */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-2xl">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Order Summary</h2>
            </div>

            {/* Cart Items */}
            <div className="space-y-4 mb-8">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{item.name}</h3>
                        <p className="text-white/60 text-sm">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-white/60 text-sm">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/80">Subtotal:</span>
                <span className="text-white">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-white/80">Shipping:</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="border-t border-white/20 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-white">Total:</span>
                  <span className="text-2xl font-bold text-white">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center">
                <div className="bg-white/10 p-3 rounded-xl mx-auto w-fit mb-2">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/80 text-xs">Free Shipping</p>
              </div>
              <div className="text-center">
                <div className="bg-white/10 p-3 rounded-xl mx-auto w-fit mb-2">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/80 text-xs">Secure Payment</p>
              </div>
              <div className="text-center">
                <div className="bg-white/10 p-3 rounded-xl mx-auto w-fit mb-2">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/80 text-xs">Money Back</p>
              </div>
            </div>
          </div>

          {/* Right Side - Delivery Form */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-2xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Delivery Information
                </h2>
              </div>
              <button
                onClick={() => navigate(-1)}
                className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-xl transition-all duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white/80 text-sm font-medium">
                    <User className="w-4 h-4" />
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white/80 text-sm font-medium">
                    <User className="w-4 h-4" />
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 text-sm font-medium">
                  <MapPin className="w-4 h-4" />
                  Delivery Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                  required
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 text-sm font-medium">
                  <Mail className="w-4 h-4" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 text-sm font-medium">
                  <Phone className="w-4 h-4" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Payment Method Info */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <CreditCard className="w-5 h-5 text-white" />
                  <span className="text-white font-medium">Payment Method</span>
                </div>
                <p className="text-white/60 text-sm">
                  Cash on Delivery (COD) - Pay when you receive your order
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 text-white py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl disabled:hover:scale-100 disabled:hover:shadow-none flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Processing Order...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-6 h-6" />
                    Place Order - ${totalAmount.toFixed(2)}
                  </>
                )}
              </button>

              {/* Security Notice */}
              <div className="text-center">
                <p className="text-white/60 text-xs">
                  🔒 Your information is secure and encrypted. We never store
                  your payment details.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
