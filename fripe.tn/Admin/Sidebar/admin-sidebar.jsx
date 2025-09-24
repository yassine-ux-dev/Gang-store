"use client";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../src/store/authStore";
import { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  Settings,
  Home,
  Tags,
  Truck,
  MessageSquare,
  Bell,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit,
  List,
  Eye,
} from "lucide-react";

// Define navigationData with sub-items for Products
const navigationData = [
  {
    title: "Main",
    items: [
      {
        title: "All Products",
        url: "/admin/all",
        icon: List,
      },
      {
        title: "Add Product",
        url: "/admin",
        icon: Plus,
      },

      {
        title: "Orders",
        url: "/admin/AdminOrders",
        icon: ShoppingCart,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Categories",
        url: "/admin/categorylist",
        icon: Tags,
      },
      {
        title: "Shipping",
        url: "/admin/shipping",
        icon: Truck,
      },
    ],
  },
];

export function AdminSidebar({ className = "" }) {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(true);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [subMenuPosition, setSubMenuPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const mobile = width < 1024;
      setIsMobileView(mobile);
      if (mobile) {
        setIsCollapsed(true);
        setIsMobileOpen(false);
      } else {
        setIsCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleMouseEnter = () => {
    if (!isMobileView) {
      setIsCollapsed(false);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobileView) {
      setIsCollapsed(true);
      setHoveredItem(null);
    }
  };
  const NavigationItem = ({ item }) => {
    const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
    const [subMenuPosition, setSubMenuPosition] = useState({ top: 0, left: 0 });

    const handleItemHover = (event) => {
      if (item.subItems && item.subItems.length > 0) {
        const rect = event.currentTarget.getBoundingClientRect();
        setSubMenuPosition({
          top: rect.top,
          left: isCollapsed ? rect.right + 8 : rect.left + rect.width + 8,
        });
        setIsSubMenuOpen(true);
      }
    };

    const handleItemLeave = () => {
      setTimeout(() => {
        setIsSubMenuOpen(false);
      }, 300);
    };

    const handleSubMenuHover = () => {
      setIsSubMenuOpen(true);
    };

    const handleSubMenuLeave = () => {
      setIsSubMenuOpen(false);
    };

    const handleNavigation = (url) => {
      navigate(url);
      setIsSubMenuOpen(false);
      if (isMobileView) {
        setIsMobileOpen(false);
      }
    };

    return (
      <div className="relative">
        <button
          onClick={() => !item.subItems && handleNavigation(item.url)}
          onMouseEnter={handleItemHover}
          onMouseLeave={handleItemLeave}
          className={`
          flex items-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 group relative w-full text-left
          ${
            item.isActive
              ? "bg-blue-600 text-white shadow-lg"
              : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          }
          ${isCollapsed ? "justify-center px-2" : ""}
        `}
        >
          <item.icon
            className={`flex-shrink-0 ${isCollapsed ? "w-6 h-6" : "w-5 h-5"}`}
          />
          {!isCollapsed && (
            <>
              <span className="font-medium">{item.title}</span>
              {item.badge && (
                <span
                  className={`
                ml-auto px-2 py-1 text-xs rounded-full font-semibold
                ${
                  item.isActive
                    ? "bg-white/20 text-white"
                    : "bg-red-100 text-red-600"
                }
              `}
                >
                  {item.badge}
                </span>
              )}
              {item.subItems && item.subItems.length > 0 && (
                <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
              )}
            </>
          )}
          {isCollapsed && item.badge && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {item.badge.length > 2 ? "9+" : item.badge}
            </span>
          )}
        </button>

        {/* Submenu */}
        {item.subItems && item.subItems.length > 0 && isSubMenuOpen && (
          <div
            className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-48"
            style={{
              top: `${subMenuPosition.top}px`,
              left: `${subMenuPosition.left}px`,
            }}
            onMouseEnter={handleSubMenuHover}
            onMouseLeave={handleSubMenuLeave}
          >
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
              {item.title}
            </div>
            {item.subItems.map((subItem) => (
              <button
                key={subItem.title}
                onClick={() => handleNavigation(subItem.url)}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-colors"
              >
                <subItem.icon className="w-4 h-4" />
                <span>{subItem.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };
  // const NavigationItem = ({ item }) => {
  //   const handleItemHover = (event) => {
  //     if (item.subItems && item.subItems.length > 0) {
  //       const rect = event.currentTarget.getBoundingClientRect();
  //       setSubMenuPosition({
  //         top: rect.top,
  //         left: rect.right + 8,
  //       });
  //       setHoveredItem(item.title);
  //     }
  //   };

  //   const handleItemLeave = () => {
  //     // Don't immediately hide - let the submenu handle its own hover
  //     setTimeout(() => {
  //       if (hoveredItem === item.title) {
  //         setHoveredItem(null);
  //       }
  //     }, 100);
  //   };

  //   const handleNavigation = (url) => {
  //     navigate(url);
  //     setHoveredItem(null);
  //   };

  //   return (
  //     <div className="relative">
  //       <button
  //         onClick={() => handleNavigation(item.url)}
  //         onMouseEnter={handleItemHover}
  //         onMouseLeave={handleItemLeave}
  //         className={`
  //           flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative w-full text-left
  //           ${
  //             item.isActive
  //               ? "bg-blue-600 text-white shadow-lg"
  //               : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
  //           }
  //           ${isCollapsed ? "justify-center px-2" : ""}
  //         `}
  //       >
  //         <item.icon
  //           className={`flex-shrink-0 ${isCollapsed ? "w-6 h-6" : "w-5 h-5"}`}
  //         />
  //         {!isCollapsed && (
  //           <>
  //             <span className="font-medium">{item.title}</span>
  //             {item.badge && (
  //               <span
  //                 className={`
  //                 ml-auto px-2 py-1 text-xs rounded-full font-semibold
  //                 ${
  //                   item.isActive
  //                     ? "bg-white/20 text-white"
  //                     : "bg-red-100 text-red-600"
  //                 }
  //               `}
  //               >
  //                 {item.badge}
  //               </span>
  //             )}
  //             {item.subItems && item.subItems.length > 0 && (
  //               <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
  //             )}
  //           </>
  //         )}
  //         {isCollapsed && item.badge && (
  //           <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
  //             {item.badge.length > 2 ? "9+" : item.badge}
  //           </span>
  //         )}
  //       </button>

  //       {/* Submenu for collapsed sidebar */}
  //       {isCollapsed &&
  //         hoveredItem === item.title &&
  //         item.subItems &&
  //         item.subItems.length > 0 && (
  //           <div
  //             className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-48"
  //             style={{
  //               top: `${subMenuPosition.top}px`,
  //               left: `${subMenuPosition.left}px`,
  //             }}
  //             onMouseEnter={() => setHoveredItem(item.title)}
  //             onMouseLeave={() => setHoveredItem(null)}
  //           >
  //             <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
  //               {item.title}
  //             </div>
  //             {item.subItems.map((subItem) => (
  //               <button
  //                 key={subItem.title}
  //                 onClick={() => handleNavigation(subItem.url)}
  //                 className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-colors"
  //               >
  //                 <subItem.icon className="w-4 h-4" />
  //                 <span>{subItem.title}</span>
  //               </button>
  //             ))}
  //           </div>
  //         )}
  //     </div>
  //   );
  // };

  const SidebarContent = ({ horizontal = false }) => (
    <div
      className={`flex ${
        horizontal ? "flex-row items-center" : "flex-col"
      } h-full`}
    >
      {/* Header - only shown in vertical mode */}
      {!horizontal && (
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className={`
                w-full flex items-center gap-1 p-1 rounded-lg hover:bg-gray-100 transition-colors
                ${isCollapsed ? "justify-center" : ""}
              `}
          >
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            {!isCollapsed && (
              <>
                <div className="flex-1 text-left">
                  <p className="font-medium text-gray-900">Admin User</p>
                  <p className="text-sm text-gray-500">admin@store.com</p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    userDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </>
            )}
          </button>
          {userDropdownOpen && !isCollapsed && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 w-full text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div
        className={`${
          horizontal
            ? "flex flex-row space-x-1 px-2"
            : "flex-1 overflow-y-auto p-4 space-y-6"
        }`}
      >
        {navigationData.map((group) => (
          <div
            key={group.title}
            className={horizontal ? "flex flex-row items-center space-x-1" : ""}
          >
            {!isCollapsed && !horizontal && (
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {group.title}
              </h3>
            )}
            <div className={horizontal ? "flex space-x-2" : "space-y-1"}>
              {group.items.map((item) => (
                <NavigationItem key={item.title} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* User Profile - only shown in vertical mode */}
      {!horizontal && (
        <div className="p-2 border-t border-gray-200 mb-5">
          <div className="relative"></div>
        </div>
      )}

      {/* Collapse Toggle - only shown in vertical mode on desktop */}
      {!horizontal && (
        <div className="hidden lg:block p-4 border-t border-gray-200">
          <button
            onClick={toggleCollapse}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {isMobileView && (
        <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 flex items-center justify-between px-4 py-3">
          {/* Menu Toggle and Logo */}
          <div className="flex items-center gap-3">
            {/* Mobile Top Navigation */}

            <SidebarContent horizontal={true} />
          </div>

          {/* User Profile on Right */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  userDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown (mobile right) */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-40">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 w-full text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Overlay
      {isMobileView && isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleMobile}
        />
      )} */}

      {/* Sidebar for desktop */}
      {!isMobileView && (
        <aside
          className={`
            fixed lg:static top-0 left-0 z-40 bg-white border-r border-gray-200
            h-screen transition-all duration-300 ease-in-out
            ${isCollapsed ? "w-16" : "w-64"}
            ${className}
          `}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <SidebarContent />
        </aside>
      )}

      {/* Mobile Sidebar */}
      {/* {isMobileView && (
        <aside
          className={`
            fixed pt-2 left-0 right-0 z-40 bg-white  border-gray-200
            transition-all duration-300 ease-in-out overflow-x-auto
            ${isMobileOpen ? "max-h-[calc(100vh-4rem)]" : "max-h-0"}
            ${className}
          `}
        >
          <SidebarContent horizontal={} />
        </aside>
      )} */}
    </>
  );
}

export default AdminSidebar;
