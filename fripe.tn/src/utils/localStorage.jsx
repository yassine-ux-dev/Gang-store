// Générer une clé unique par utilisateur
const FAVORITES_KEY = (userId) => `favorites_${userId}`;

// Ajouter un produit aux favoris de l'utilisateur
export const addFavoriteToLocalStorage = (userId, product) => {
  const favorites = getFavoritesFromLocalStorage(userId);
  if (!favorites.some((p) => p._id === product._id)) {
    favorites.push(product);
    localStorage.setItem(FAVORITES_KEY(userId), JSON.stringify(favorites));
  }
};

// Supprimer un produit des favoris
export const removeFavoriteFromLocalStorage = (userId, productId) => {
  const favorites = getFavoritesFromLocalStorage(userId);
  const updatedFavorites = favorites.filter(
    (product) => product._id !== productId
  );
  localStorage.setItem(FAVORITES_KEY(userId), JSON.stringify(updatedFavorites));
};

// Récupérer les favoris de l'utilisateur
export const getFavoritesFromLocalStorage = (userId) => {
  const favoritesJSON = localStorage.getItem(FAVORITES_KEY(userId));
  return favoritesJSON ? JSON.parse(favoritesJSON) : [];
};
