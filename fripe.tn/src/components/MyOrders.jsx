"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";
function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const authData = JSON.parse(localStorage.getItem("auth-storage"));
        const userId = authData?.state?.user?._id;

        if (!userId) throw new Error("No user found. Please login.");

        const res = await fetch(`/api/orders/user/${userId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch orders");

        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleBack = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px] p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="text-red-600 text-xl font-semibold mb-2">Error</div>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="max-w-2xl mx-auto p-8">
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border mt-[30px]"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="font-medium">Back</span>
        </button>
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No orders found
          </h3>
          <p className="text-gray-600">You haven't placed any orders yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-2 ">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border mt-[80px]"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="font-medium">Back</span>
        </button>

        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-semibold text-gray-900">
            Orders <span className="text-teal-500 font-normal">List</span>
          </h1>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <LoadingSpinner />
              <p className="text-gray-600 text-sm mt-4">Loading orders...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
            <div className="text-red-600 text-lg font-semibold mb-2">Error</div>
            <p className="text-red-700">{error}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders &&
              orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between ">
                    {/* Left side - Product info */}
                    <div className="flex items-center space-x-4">
                      {/* Product Image Placeholder */}
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {order.products && order.products.length > 0 && (
                          <img
                            src={order.products[0].product?.image}
                            alt={order.products[0].product?.name || "Product"}
                            className="w-full h-full object-cover rounded-lg"
                            onError={(e) => {
                              console.error(
                                "Image failed to load:",
                                order.products[0].product?.image
                              );
                              e.target.style.display = "none"; // Hide broken image
                            }}
                          />
                        )}
                      </div>

                      {/* Order Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 mb-1">
                          Order #{order._id.slice(-8).toUpperCase()}
                        </h3>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>
                              <span className="font-medium">Price:</span>{" "}
                              {order.totalAmount} TND{" "}
                            </span>
                            <span>
                              <span className="font-medium">Adresse:</span>{" "}
                              {order.address}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>
                              <span className="font-medium">Date:</span>{" "}
                              {order.createdAt.substring(0, 10)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right side - Status and Actions */}
                    <div className="flex flex-col xl:flex-row gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <p>{order.status}</p>
                      </div>

                      {/* Track Order Button */}
                      <button className="btn-secondary !p-1.5 !text-xs">
                        Track Order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && (!orders || orders.length === 0) && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No orders found
            </h3>
            <p className="text-gray-600">
              There are no orders to display at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
