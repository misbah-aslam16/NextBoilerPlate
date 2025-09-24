import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import websocketSlice from './slices/websocketSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    websocket: websocketSlice,
  },
});

export default store;
