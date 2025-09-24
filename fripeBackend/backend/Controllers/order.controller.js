import Order from "../Models/order.model.js";
import { User } from "../Models/user.model.js";
import asyncHandler from "express-async-handler";

export const createOrder = async (req, res) => {
  try {
    console.log("Incoming order:", req.body); // 👀 log the payload

    const {
      user,
      products,
      totalAmount,
      firstName,
      lastName,
      address,
      email,
      phone,
    } = req.body;

    if (
      !user ||
      !products ||
      !totalAmount ||
      !firstName ||
      !lastName ||
      !address ||
      !email ||
      !phone
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const order = new Order({
      user,
      products,
      totalAmount,
      firstName,
      lastName,
      address,
      email,
      phone,
    });
    await order.save();

    res.status(201).json({
      message: "Order created successfully",
      data: {
        user,
        products,
        totalAmount,
        firstName,
        lastName,
        address,
        email,
        phone,
      },
    });
  } catch (error) {
    console.error("Error creating order:", error); // 👀 log the error
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getAllOrders = asyncHandler(async (req, res) => {
  console.log("Admin user:", req.user); // check if user exists

  // Fetch all orders (or filter by user if needed)
  const orders = await Order.find({}).populate("user", "id name email");

  res.json(orders);
});

// Get user-specific orders
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ user: userId })
      .populate({
        path: "products.product", // products array → product ref
        select: "name image price", // only pick useful fields
      })
      .populate("user", "name email"); // already working for user
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await Order.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
