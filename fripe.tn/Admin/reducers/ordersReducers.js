import {
  ORDER_LIST_REQUEST,
  ORDER_LIST_SUCCESS,
  ORDER_LIST_FAIL,
} from "../../src/constants/orderConstants";

export const orderListReducer = (state = { orders: [] }, action) => {
  switch (action.type) {
    case ORDER_LIST_REQUEST:
      console.log("Reducer: ORDER_LIST_REQUEST");
      return { loading: true };
    case ORDER_LIST_SUCCESS:
      console.log("Reducer: ORDER_LIST_SUCCESS with payload:", action.payload);
      return { loading: false, orders: action.payload };
    case ORDER_LIST_FAIL:
      console.log("Reducer: ORDER_LIST_FAIL with error:", action.payload);
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
export const orderDeliverReducer = (state = {}, action) => {
  switch (action.type) {
    case ORDER_DELIVER_SUCCESS:
      return { success: true, order: action.payload };
    case ORDER_DELIVER_FAIL:
      return { error: action.payload };
    default:
      return state;
  }
};
