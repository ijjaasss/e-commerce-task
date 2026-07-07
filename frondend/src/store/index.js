import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/authSlice';
import productReducer from './slice/productsSlice';
import cartReducer from './slice/cartSlice';
import orderReducer from './slice/orderSlice';
import adminReducer from './slice/adminSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products:productReducer,
    cart:cartReducer,
    order:orderReducer,
    admin:adminReducer,
  },
});

