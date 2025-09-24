// import { createSlice, createSelector, createAction } from "@reduxjs/toolkit";
// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_BASE_URL;

// // Helper function to get token from cookies
// const getTokenFromCookies = () => {
//   const name = "token=";
//   const decodedCookie = decodeURIComponent(document.cookie);
//   const cookies = decodedCookie.split(";");

//   for (let i = 0; i < cookies.length; i++) {
//     let cookie = cookies[i].trim();
//     if (cookie.startsWith(name)) {
//       return cookie.substring(name.length);
//     }
//   }
//   return null;
// };

// // ✅ Actions with createAction
// export const fetchOrdersRequest = createAction(
//   "adminOrders/fetchOrdersRequest"
// );
// export const fetchOrdersSuccess = createAction(
//   "adminOrders/fetchOrdersSuccess"
// );
// export const fetchOrdersFailure = createAction(
//   "adminOrders/fetchOrdersFailure"
// );

// export const updateOrderStatusSuccess = createAction(
//   "adminOrders/updateOrderStatusSuccess"
// );
// export const deleteOrderSuccess = createAction(
//   "adminOrders/deleteOrderSuccess"
// );

// // Async action to fetch all orders
// export const fetchAllOrders = () => async (dispatch) => {
//   dispatch(fetchOrdersRequest());
//   try {
//     const token = getTokenFromCookies();
//     const authData = JSON.parse(localStorage.getItem("auth-storage"));
//     const userId = authData?.state?.user?._id;
//     console.log("userId:", userId);

//     const response = await axios.get(`${API_URL}/api/admin/orders`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     console.log("Fetched orders:", response.data);
//     dispatch(fetchOrdersSuccess(response.data));
//   } catch (error) {
//     const errorMessage = error.response?.data?.message || error.message;
//     dispatch(fetchOrdersFailure(errorMessage));
//   }
// };

// // Async action to update order status
// export const updateOrderStatus =
//   ({ id, status }) =>
//   async (dispatch) => {
//     try {
//       const token = getTokenFromCookies();
//       if (!token) throw new Error("No token found. Please login.");

//       const response = await axios.put(
//         `${API_URL}/api/admin/orders/${id}`,
//         { status },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       dispatch(updateOrderStatusSuccess(response.data));
//     } catch (error) {
//       console.error("Update order status failed:", error.message);
//     }
//   };

// // Async action to delete an order
// export const deleteOrder = (id) => async (dispatch) => {
//   try {
//     const token = getTokenFromCookies();
//     if (!token) throw new Error("No token found. Please login.");

//     await axios.delete(`${API_URL}/api/admin/orders/${id}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     dispatch(deleteOrderSuccess(id));
//   } catch (error) {
//     console.error("Delete order failed:", error.message);
//   }
// };

// const adminOrdersSlice = createSlice({
//   name: "adminOrders",
//   initialState: {
//     orders: [],
//     totalOrders: 0,
//     totalSales: 0,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOrdersRequest, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchOrdersSuccess, (state, action) => {
//         state.loading = false;
//         console.log("Reducer received:", action.payload);
//         state.orders = action.payload.orders || action.payload;
//         state.totalOrders = action.payload.totalOrders || state.orders.length;
//         state.totalSales = action.payload.totalSales || 0;
//       })
//       .addCase(fetchOrdersFailure, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // ✅ fixes here
//       .addCase(updateOrderStatusSuccess, (state, action) => {
//         const updatedOrder = action.payload;
//         const orderIndex = state.orders.findIndex(
//           (order) => order._id === updatedOrder._id
//         );
//         if (orderIndex !== -1) {
//           state.orders[orderIndex] = updatedOrder;
//         }
//       })
//       .addCase(deleteOrderSuccess, (state, action) => {
//         state.orders = state.orders.filter(
//           (order) => order._id !== action.payload
//         );
//         state.totalOrders = state.orders.length;
//         state.totalSales = state.orders.reduce(
//           (acc, order) => acc + (order.totalPrice || 0),
//           0
//         );
//       });
//   },
// });

// // Memoized selectors
// export const selectAdminOrders = createSelector(
//   [(state) => state.adminOrders?.orders],
//   (orders) => orders || []
// );

// export const selectAdminStats = createSelector(
//   [
//     (state) => state.adminOrders?.totalOrders,
//     (state) => state.adminOrders?.totalSales,
//     (state) => state.adminOrders?.loading,
//     (state) => state.adminOrders?.error,
//   ],
//   (totalOrders, totalSales, loading, error) => ({
//     totalOrders: totalOrders || 0,
//     totalSales: totalSales || 0,
//     loading: loading || false,
//     error: error || null,
//   })
// );

// export default adminOrdersSlice.reducer;
