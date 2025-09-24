// App.jsx
import { useAuthStore } from "./store/authStore";
import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import Hero from "./sections/Hero";
import CategoryPage from "./sections/CategoryPage";
// import Produit from "./components/Produit";
// import MenZone from "./sections/MenZone";
import Dashboard from "./sections/Dashboard";
import RedirectAdminUser from "./components/RedirectAdminUser";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
// import HommeSpace from "./sections/HommeSpace";
import ProductList from "../Admin/pages/ProductList";
import SignupForm from "./sections/SignupForm";
import LoadingSpinner from "./components/LoadingSpinner";
import { useState } from "react";
import Nav from "./components/Nav";
// import Admin from "../Admin/admin";
import ProductUpdate from "../Admin/pages/ProductUpdate";
import AdminLayout from "../Admin/AdminLayout";
import CategoryList from "../Admin/pages/categoryList";
import AllProducts from "../Admin/pages/AllProducts.jsx";
import Favorites from "./components/Favorites.jsx";
import ProductDetails from "./components/ProductDetails";
import Panier from "./components/Panier";
import UserLayout from "../User/page/UserLayout.jsx";
import PlaceOrder from "./components/PlaceOrder.jsx";
import MyOrders from "./components/MyOrders.jsx";
import AdminOrders from "../Admin/pages/AdminOrders.jsx";
import ProductShipped from "../Admin/pages/ProductShipped.jsx";
import { configureStore } from "@reduxjs/toolkit";

// import adminOrdersReducer from "../Admin/pages/adminOrdersSlice.jsx"; // make sure path is correct
const RedirectAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user.isVerified) {
    return <Navigate to="/Dashboard" replace />;
  }

  return children;
};

function App() {
  const { isCheckingAuth, checkAuth, isAuthenticated, user } = useAuthStore();
  const [cartItems, setCartItems] = useState({});

  useEffect(() => {
    useAuthStore.getState().checkAuth?.();
  }, []);
  console.log("isAuthenticated:", isAuthenticated);
  console.log("user:", user);
  if (isCheckingAuth) return <LoadingSpinner />;

  return (
    <>
      <Nav cartItems={cartItems} />

      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<ProductList />} /> // /admin
          <Route path="products" element={<ProductList />} /> // /admin/products
          <Route path="all" element={<AllProducts />} />
          <Route path="categorylist" element={<CategoryList />} /> //
          <Route path="product/update/:_id" element={<ProductUpdate />} />
          <Route path="AdminOrders" element={<AdminOrders />} />
          <Route path="shipping" element={<ProductShipped />} />
          {/* Add more nested admin routes here */}
        </Route>
        <Route
          path="/"
          element={
            <RedirectAdminUser>
              <Hero />
            </RedirectAdminUser>
          }
        />{" "}
        <Route path="nav" element={<Nav />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route
          path="/product/:id"
          element={
            <ProductDetails cartItems={cartItems} setCartItems={setCartItems} />
          }
        />
        <Route
          path="/panier"
          element={<Panier cartItems={cartItems} setCartItems={setCartItems} />}
        />{" "}
        <Route path="Favorites" element={<Favorites />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        {/* <Route path="MenZone" element={<MenZone />} /> */}
        <Route
          path="/signup"
          element={
            <RedirectAuthenticatedUser>
              <SignupForm />
            </RedirectAuthenticatedUser>
          }
        />
        <Route path="*" element={<Hero />} />
      </Routes>

      <Toaster />
    </>
  );
}

export default App;
