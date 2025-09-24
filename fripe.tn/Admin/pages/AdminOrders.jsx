import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LoadingSpinner from "../../src/components/LoadingSpinner";
import { listOrders } from "../../src/actions/orderActions";
import { useAuthStore } from "../../src/store/authStore";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminOrders = ({ history }) => {
  const backendBaseUrl = "http://localhost:3000"; // or the actual domain in production
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user, accessToken } = useAuthStore();
  const { orders, loading, error } =
    useSelector((state) => state.orderList) || {};

  const userLogin = useSelector((state) => state.userLogin) || {};
  const { userInfo } = userLogin;
  const statusHandler = async (e, orderId) => {
    const newStatus = e.target.value;
    console.log("Status change attempted:", orderId, newStatus);

    try {
      const response = await axios.put(
        `${backendBaseUrl}/api/orders/status`,
        { orderId, status: newStatus },
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          withCredentials: true,
        }
      );

      console.log("Status update response:", response.data);

      if (response.data.success) {
        dispatch(listOrders(accessToken));

        // ✅ Redirect when status = Shipped
        if (newStatus === "Shipped") {
          navigate("/admin/shipping");
          // or navigate(`/admin/shipping/${orderId}`) if you want order-specific
        }
      }
    } catch (error) {
      console.log("Error updating status:", error);
    }
  };

  useEffect(() => {
    console.log(
      "Effect triggered - isAuthenticated:",
      isAuthenticated,
      "user:",
      user,
      "accessToken:",
      accessToken
    );
    console.log("User role:", user?.role);
    console.log("AccessToken exists:", !!accessToken);
    if (isAuthenticated && user?.role === "admin" && accessToken) {
      console.log("Dispatching listOrders for admin:", user.email);
      dispatch(listOrders(accessToken));
    } else {
      console.log("No admin user or token found, redirecting to login.");
      console.log(
        "Conditions check: isAuthenticated:",
        isAuthenticated,
        "role:",
        user?.role,
        "accessToken:",
        !!accessToken
      );
    }
  }, [dispatch, user, isAuthenticated, accessToken]);

  useEffect(() => {
    console.log(
      "AdminOrders: State updated - orders:",
      orders,
      "loading:",
      loading,
      "error:",
      error
    );
  }, [orders, loading, error]);

  console.log("Orders data:", orders);
  console.log("Loading:", loading, "Error:", error);
  console.log(
    "Order statuses:",
    orders?.map((order) => ({ id: order._id, status: order.status }))
  );

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 mt-10">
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
          <div className="space-y-3 sm:space-y-4">
            {orders &&
              orders
                .filter((order) => order.status !== "Shipped")
                .map((order) => (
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

                      {/* Right side - Status and Actions */}
                      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full sm:w-auto lg:w-full xl:w-auto">
                        <select
                          onChange={(e) => statusHandler(e, order._id)}
                          value={order.status || "Order Placed"}
                          className="text-xs sm:text-sm p-2 sm:p-3 ring-1 ring-slate-900/5 rounded-md w-full sm:w-40 lg:w-full xl:w-40 bg-white border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
                        >
                          <option value="Order Placed">Order Placed</option>
                          <option value="Packing">Packing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">
                            Out for Delivery
                          </option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        )}

        {/* Empty State */}
        {!loading &&
          !error &&
          (!orders ||
            orders.filter((order) => order.status !== "Shipped").length ===
              0) && (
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
};

export default AdminOrders;
