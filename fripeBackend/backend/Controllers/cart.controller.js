import { User } from "../Models/user.model.js";
import Product from "../Models/product.Model.js"; // Import du modèle Product

export const getCartProducts = async (req, res) => {
  console.log(
    "getCartProducts called, req.user:",
    req.user ? req.user._id : "no user"
  );
  try {
    const user = await User.findById(req.user._id).populate(
      "cartItems.product"
    );

    if (!user) {
      console.log("User not found for id:", req.user._id);
      return res.status(404).json({ message: "User not found" });
    }

    const cartItems = user.cartItems.map((item) => ({
      ...item.product.toJSON(),
      quantity: item.quantity,
      cartItemId: item._id,
    }));

    console.log("Returning cart items:", cartItems.length);
    res.json(cartItems);
  } catch (error) {
    console.error("Error fetching cart products:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const addToCart = async (req, res) => {
  try {
    console.log("addToCart called with:", req.body);

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized - user not found" });
    }

    const { productId, quantity = 1 } = req.body;
    const user = await User.findById(req.user._id); // refetch to ensure we can save

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.countInStock < quantity) {
      return res.status(400).json({
        message: "Insufficient stock",
        available: product.countInStock,
      });
    }

    // Check if product is already in cart
    const existingItem = user.cartItems.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      user.cartItems.push({ product: productId, quantity });
    }

    // Save to database
    const savedUser = await user.save();
    await savedUser.populate("cartItems.product");

    console.log("User cart after save:", savedUser.cartItems);

    res.json({
      message: "Product added to cart",
      cartItems: savedUser.cartItems,
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const removeAllFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    if (!productId) {
      // Vider tout le panier
      user.cartItems = [];
    } else {
      // Supprimer un produit spécifique
      user.cartItems = user.cartItems.filter(
        (item) => item.product.toString() !== productId
      );
    }

    await user.save();

    // Populate pour la réponse
    await user.populate("cartItems.product");

    res.json({
      message: productId ? "Product removed from cart" : "Cart cleared",
      cartItems: user.cartItems,
    });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateQuantity = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { quantity } = req.body;
    const user = req.user;

    // Trouver l'item dans le panier
    const cartItem = user.cartItems.find(
      (item) => item.product.toString() === productId
    );

    if (!cartItem) {
      return res.status(404).json({ message: "Product not found in cart" });
    }

    // Vérifier le stock si on augmente la quantité
    if (quantity > cartItem.quantity) {
      const product = await Product.findById(productId);
      const additionalQuantity = quantity - cartItem.quantity;

      if (product.countInStock < additionalQuantity) {
        return res.status(400).json({
          message: "Insufficient stock",
          available: product.countInStock,
          currentQuantity: cartItem.quantity,
        });
      }
    }

    if (quantity === 0) {
      // Supprimer l'item si quantité = 0
      user.cartItems = user.cartItems.filter(
        (item) => item.product.toString() !== productId
      );
    } else {
      // Mettre à jour la quantité
      cartItem.quantity = quantity;
    }

    await user.save();

    // Populate pour la réponse
    await user.populate("cartItems.product");

    res.json({
      message: "Quantity updated",
      cartItems: user.cartItems,
    });
  } catch (error) {
    console.error("Error updating cart item quantity:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
