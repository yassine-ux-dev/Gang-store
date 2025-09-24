import axios from "axios";
import {
  ORDER_LIST_REQUEST,
  ORDER_LIST_SUCCESS,
  ORDER_LIST_FAIL,
} from "../constants/orderConstants";

export const updateOrderStatus = (id, status) => async (dispatch, getState) => {
  try {
    const { authStore } = getState();
    const token = authStore?.accessToken;
    const config = {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    };
    const { data } = await axios.put(
      `http://localhost:3000/api/orders/${id}`,
      { isDelivered: status === "delivered" },
      config
    );
    // After update, refetch orders
    dispatch(listOrders(token));
  } catch (error) {
    console.error("Update order status error:", error);
  }
};
export const listOrders = (token) => async (dispatch) => {
  try {
    console.log("Token being sent:", token);
    dispatch({ type: "ORDER_LIST_REQUEST" });
    const config = {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    };
    const response = await axios.get(
      `http://localhost:3000/api/orders`,
      config
    );
    console.log("Full response:", response);
    const data = response.data; // Extract the response data
    console.log("Raw response data:", data); // Log the actual data
    dispatch({ type: "ORDER_LIST_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "ORDER_LIST_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};
export const toggleDeliverStatus = (orderId, token) => async (dispatch) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await axios.put(
      `/api/orders/${orderId}/deliver`,
      {},
      config
    );

    dispatch({ type: ORDER_DELIVER_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: ORDER_DELIVER_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};
