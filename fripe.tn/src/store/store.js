// src/store/index.js or similar
import { orderListReducer } from "../../Admin/reducers/ordersReducers";
import { combineReducers, createStore } from "redux";

const reducer = combineReducers({
  orderList: orderListReducer,
});

const store = createStore(reducer);

export default store;
