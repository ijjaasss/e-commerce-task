import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../services/api';



const initialState = {
  orders: [],
  currentOrder: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  pages: 1,
};

export const createOrder = createAsyncThunk(
  'order/createOrder',
  async ({ orderItems, shippingAddress }) => {
    const response = await api.post('/orders/create', { orderItems, shippingAddress });
    return response.data;
  }
);

export const fetchMyOrders = createAsyncThunk('order/fetchMyOrders', async () => {
  const response = await api.get('/orders/my-orders');
  return response.data;
});

export const fetchOrderById = createAsyncThunk('order/fetchOrderById', async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
});

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.currentOrder = action.payload.order;
        }
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to create order';
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.orders = action.payload.orders;
        }
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.currentOrder = action.payload.order;
        }
      });
  },
});

export const { clearError, clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;