import React from "react";
import { useSelector } from "react-redux";
import { useAuthStore } from "../store/authStore";

const FavoritesCounts = () => {
  const favorites = useSelector((state) => state.favorites);
  const favoriteCount = favorites.length;
  const { isAuthenticated } = useAuthStore();

  // ❌ If not authenticated, don't show anything
  if (!isAuthenticated) return null;

  return (
    <div className="absolute left-2 top-8">
      {favoriteCount > 0 && (
        <span className="px-1 py-0 text-xs text-white bg-pink-500 rounded-full">
          {favoriteCount}
        </span>
      )}
    </div>
  );
};

export default FavoritesCounts;
