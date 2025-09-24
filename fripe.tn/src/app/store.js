// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice"; // Your API slice
import favoritesReducer from "../components/favoriteSlice";
import { getFavoritesFromLocalStorage } from "../utils/localStorage";
import { orderListReducer } from "../../Admin/reducers/ordersReducers";

const initialFavorites = getFavoritesFromLocalStorage() || [];
export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    favorites: favoritesReducer,
    orderList: orderListReducer,
  },
  preloadedState: {
    favorites: initialFavorites,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
