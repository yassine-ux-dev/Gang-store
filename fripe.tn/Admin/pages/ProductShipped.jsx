import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoadingSpinner from "../../src/components/LoadingSpinner";
import { listOrders } from "../../src/actions/orderActions";
import { useAuthStore } from "../../src/store/authStore";

const ProductShipped = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user, accessToken } = useAuthStore();
  const { orders, loading, error } =
    useSelector((state) => state.orderList) || {};

  useEffect(() => {
    if (isAuthenticated && user?.role === "admin" && accessToken) {
      dispatch(listOrders(accessToken));
    }
  }, [dispatch, user, isAuthenticated, accessToken]);

  // Filter orders with status "Shipped"
  const shippedOrders =
    orders?.filter((order) => order.status === "Shipped") || [];

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 mt-10">
          <h1 className="text-2xl font-semibold text-gray-900">
            Shipped <span className="text-teal-500 font-normal">Orders</span>
          </h1>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <LoadingSpinner />
              <p className="text-gray-600 text-sm mt-4">
                Loading shipped orders...
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
            <div className="text-red-600 text-lg font-semibold mb-2">Error</div>
            <p className="text-red-700">{error}</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {shippedOrders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 sm:p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                  {/* Left side - Product info */}
                  <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 gap-3 flex-1">
                    {/* Product Image Placeholder */}
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400"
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

                    {/* Order Details */}
                    <div className="space-y-3 text-xs sm:text-sm text-gray-600">
                      {/* First row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <span>
                          <span className="font-medium">Price:</span> TND{" "}
                          {order.totalAmount}
                        </span>
                        <span>
                          <span className="font-medium">Adresse:</span>{" "}
                          {order.address}
                        </span>
                      </div>

                      {/* Second row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <span>
                          <span className="font-medium">Date:</span>{" "}
                          {order.createdAt.substring(0, 10)}
                        </span>
                        <span>
                          <span className="font-medium">phone:</span>{" "}
                          {order.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Status */}
                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full sm:w-auto lg:w-full xl:w-auto">
                    <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-2 rounded-md">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && shippedOrders.length === 0 && (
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
              No shipped orders found
            </h3>
            <p className="text-gray-600">
              There are no orders with shipped status at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductShipped;
