import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Product from "../../Product/product";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { getFavoritesFromLocalStorage } from "../utils/localStorage";
import { useAuthStore } from "../../src/store/authStore";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { setFavorites } from "./favoriteSlice";

const Favorites = () => {
  const user = useAuthStore((state) => state.user);
  const userId = user?._id;
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites || []);
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      const storedFavorites = getFavoritesFromLocalStorage(userId);
      console.log("Favorites loaded:", storedFavorites);
      dispatch(setFavorites(storedFavorites));
    }
  }, [userId, dispatch]);
  const handleBack = () => {
    navigate("/");
    console.log("Navigate back");
  };
  return (
    <div className="container mx-auto px-4 py-8">
      <button
        variant="ghost"
        onClick={handleBack}
        className="group flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border mt-[60px]"
      >
        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
        <span className="font-medium">Back</span>
      </button>

      <h1 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
        Favorite Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {favorites.length > 0 ? (
          favorites.map((product) => (
            <Product key={product._id} product={product} />
          ))
        ) : (
          <p className="text-gray-500">Aucun produit favori trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default Favorites;
