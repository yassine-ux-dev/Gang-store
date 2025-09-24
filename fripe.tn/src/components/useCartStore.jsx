// useCartStore.jsx
import { create } from "zustand";
import axios from "./axios";
import { toast } from "react-hot-toast";

axios.defaults.withCredentials = true;

export const useCartStore = create((set, get) => ({
  cart: [],
  coupon: null,
  total: 0,
  subtotal: 0,

  getCartItems: async () => {
    try {
      console.log("Fetching cart items...");
      const res = await axios.get("/cart", { withCredentials: true });
      console.log("Cart items fetched successfully:", res.data);
      set({ cart: res.data });
      get().calculateTotals(); // Calculate totals after fetching
    } catch (error) {
      console.error("Error fetching cart items:", error);
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
      } else if (error.request) {
        console.error("No response received:", error.request);
      } else {
        console.error("Request setup error:", error.message);
      }
      if (error.response?.status === 401) {
        console.log("User not authenticated, cart will be empty");
      } else {
        toast.error("Failed to fetch cart items");
      }
      set({ cart: [] });
    }
  },

  addToCart: async (product, qty = 1) => {
    try {
      console.log("Adding to cart:", product._id, qty);

      const response = await axios.post(
        "/cart",
        { productId: product._id, quantity: qty },
        { withCredentials: true }
      );

      toast.success("Added to cart");
      console.log("API call successful", response.data);

      // Instead of calling getCartItems, update the local state directly
      // This prevents the infinite loop
      const newItem = {
        ...product,
        quantity: qty,
        // Make sure the response contains the updated item data
        ...response.data.item, // Adjust this based on your API response
      };

      set((prevState) => {
        const existingItemIndex = prevState.cart.findIndex(
          (item) => item._id === product._id
        );

        if (existingItemIndex >= 0) {
          // Update quantity if item exists
          const updatedCart = [...prevState.cart];
          updatedCart[existingItemIndex] = {
            ...updatedCart[existingItemIndex],
            quantity: updatedCart[existingItemIndex].quantity + qty,
          };
          return { cart: updatedCart };
        } else {
          // Add new item
          return { cart: [...prevState.cart, newItem] };
        }
      });

      get().calculateTotals();
    } catch (error) {
      console.error(
        "Add to cart error:",
        error.response?.data || error.message
      );
      if (error.response?.status === 401) {
        toast.error("Please login to add items to cart");
      } else if (error.response?.status === 400) {
        toast.error(error.response.data.message || "Insufficient stock");
      } else {
        toast.error("Failed to add to cart");
      }
      throw error;
    }
  },

  removeFromCart: async (productId) => {
    try {
      await axios.delete(`/cart`, { data: { productId } });
      set((prevState) => ({
        cart: prevState.cart.filter((item) => item._id !== productId),
      }));
      get().calculateTotals();
    } catch (error) {
      console.error("Remove from cart error:", error);
      toast.error("Failed to remove item from cart");
    }
  },

  updateQuantity: async (productId, qty) => {
    try {
      if (qty === 0) {
        get().removeFromCart(productId);
        return;
      }

      await axios.put(`/cart/${productId}`, { qty });
      set((prevState) => ({
        cart: prevState.cart.map((item) =>
          item._id === productId ? { ...item, quantity: qty } : item
        ),
      }));
      get().calculateTotals();
    } catch (error) {
      console.error("Update quantity error:", error);
      toast.error("Failed to update quantity");
    }
  },

  calculateTotals: () => {
    const { cart } = get();
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    set({ subtotal, total: subtotal });
  },
  clearCart: () => set({ cart: [] }),
}));
