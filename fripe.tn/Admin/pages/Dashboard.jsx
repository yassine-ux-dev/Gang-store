import { AdminLayout } from "../Admin/AdminLayout";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    title: "Orders",
    value: "2,350",
    change: "+180.1%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "Products",
    value: "1,234",
    change: "+19%",
    trend: "up",
    icon: Package,
  },
  {
    title: "Active Customers",
    value: "856",
    change: "-2.1%",
    trend: "down",
    icon: Users,
  },
];

const recentOrders = [
  {
    id: "#1234",
    customer: "John Doe",
    email: "john.doe@example.com",
    amount: "$1,999.00",
    status: "Completed",
  },
  {
    id: "#1235",
    customer: "Jane Smith",
    email: "jane.smith@example.com",
    amount: "$39.00",
    status: "Processing",
  },
  {
    id: "#1236",
    customer: "Bob Johnson",
    email: "bob.johnson@example.com",
    amount: "$299.00",
    status: "Shipped",
  },
  {
    id: "#1237",
    customer: "Alice Brown",
    email: "alice.brown@example.com",
    amount: "$159.00",
    status: "Pending",
  },
];

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8 p-4 md:p-6">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Dashboard
            </h1>
            <p className="text-sm md:text-base text-gray-600">
              Welcome back! Here's what's happening with your store today.
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base font-medium w-full sm:w-auto">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white p-4 md:p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm font-medium text-gray-600 truncate">
                    {stat.title}
                  </p>
                  <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1 md:mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className="p-2 md:p-3 bg-blue-50 rounded-lg flex-shrink-0 ml-3">
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                </div>
              </div>
              <div className="flex items-center mt-3 md:mt-4">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 text-green-500 flex-shrink-0" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 md:w-4 md:h-4 text-red-500 flex-shrink-0" />
                )}
                <span
                  className={`text-xs md:text-sm font-medium ml-1 ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
                <span className="text-xs md:text-sm text-gray-500 ml-1 hidden sm:inline">
                  from last month
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
          {/* Recent Orders */}
          <div className="xl:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                Recent Orders
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-1">
                You have 23 new orders this week.
              </p>
            </div>
            <div className="p-4 md:p-6">
              <div className="space-y-3 md:space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 bg-gray-50 rounded-lg space-y-2 sm:space-y-0 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-gray-900 text-sm md:text-base">
                              {order.id}
                            </p>
                            <span
                              className={`inline-block px-2 py-1 text-xs rounded-full font-medium sm:hidden ${
                                order.status === "Completed"
                                  ? "bg-green-100 text-green-800"
                                  : order.status === "Processing"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {order.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">
                            {order.customer}
                          </p>
                          <p className="text-xs md:text-sm text-gray-500 truncate">
                            {order.email}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:flex-col sm:items-end sm:text-right">
                      <p className="font-semibold text-gray-900 text-sm md:text-base">
                        {order.amount}
                      </p>
                      <span
                        className={`inline-block px-2 py-1 text-xs rounded-full font-medium hidden sm:inline-block mt-1 ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : order.status === "Processing"
                            ? "bg-yellow-100 text-yellow-800"
                            : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 md:p-6 border-b border-gray-200">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                Quick Actions
              </h2>
              <p className="text-sm md:text-base text-gray-600 mt-1">
                Manage your store efficiently
              </p>
            </div>
            <div className="p-4 md:p-6 space-y-3">
              <button className="w-full flex items-center gap-3 p-3 text-left bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors group">
                <Plus className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="font-medium text-sm md:text-base">
                  Add New Product
                </span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
                <Package className="w-4 h-4 md:w-5 md:h-5 text-gray-600 flex-shrink-0" />
                <span className="font-medium text-gray-900 text-sm md:text-base">
                  Manage Inventory
                </span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-gray-600 flex-shrink-0" />
                <span className="font-medium text-gray-900 text-sm md:text-base">
                  View Customers
                </span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group">
                <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-gray-600 flex-shrink-0" />
                <span className="font-medium text-gray-900 text-sm md:text-base">
                  Process Orders
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
