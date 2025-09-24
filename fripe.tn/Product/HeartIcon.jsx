// src/components/HeartIcon.js
import React, { useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  addToFavorites,
  removeFromFavorites,
  setFavorites,
} from "../src/components/favoriteSlice"; // Ensure the path to favoriteSlice is correct
import {
  addFavoriteToLocalStorage,
  getFavoritesFromLocalStorage,
  removeFavoriteFromLocalStorage,
} from "../src/utils/localStorage";
import { useAuthStore } from "../src/store/authStore"; // adapte le chemin exact

const HeartIcon = ({ product }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites || []); // Ensure state.favorites is accessed correctly
  const user = useAuthStore((state) => state.user);
  const userId = user?._id;
  const isFavorite = favorites.some((p) => p._id === product._id);

  useEffect(() => {
    if (userId) {
      const favoritesFromLocalStorage = getFavoritesFromLocalStorage(userId);
      dispatch(setFavorites(favoritesFromLocalStorage));
    }
  }, [dispatch, userId]);

  const toggleFavorite = () => {
    if (!userId) return; // Ne rien faire si non connecté

    if (isFavorite) {
      dispatch(removeFromFavorites(product._id));
      removeFavoriteFromLocalStorage(userId, product._id);
    } else {
      dispatch(addToFavorites(product));
      addFavoriteToLocalStorage(userId, product);
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`
        relative p-2 rounded-full transition-all duration-300 ease-in-out
        transform hover:scale-110 active:scale-95
        ${
          isFavorite
            ? "bg-red-500/20 text-red-500 shadow-lg shadow-red-500/25"
            : "bg-white/90 text-gray-600 hover:bg-white hover:text-red-500 shadow-md hover:shadow-lg"
        }
        backdrop-blur-sm border border-white/20
        group
      `}
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <div className="relative">
        {isFavorite ? (
          <FaHeart size={20} className="animate-pulse drop-shadow-sm" />
        ) : (
          <FaRegHeart
            size={20}
            className="transition-all duration-300 group-hover:animate-bounce"
          />
        )}

        {/* Particules d'animation pour l'état favori */}
        {isFavorite && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-1 bg-red-400 rounded-full animate-ping absolute top-0 left-1/2 transform -translate-x-1/2"></div>
            <div className="w-1 h-1 bg-red-400 rounded-full animate-ping absolute bottom-0 left-1/2 transform -translate-x-1/2 delay-100"></div>
            <div className="w-1 h-1 bg-red-400 rounded-full animate-ping absolute left-0 top-1/2 transform -translate-y-1/2 delay-200"></div>
            <div className="w-1 h-1 bg-red-400 rounded-full animate-ping absolute right-0 top-1/2 transform -translate-y-1/2 delay-300"></div>
          </div>
        )}
      </div>
    </button>
  );
};

export default HeartIcon;
