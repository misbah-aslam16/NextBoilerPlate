import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isConnected: false,
  messages: [],
  error: null,
};

const websocketSlice = createSlice({
  name: 'websocket',
  initialState,
  reducers: {
    setConnected: (state, action) => {
      state.isConnected = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setError: (state, action) => {
      state.error = action.payload ? action.payload.message || 'WebSocket error occurred' : null;
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const { setConnected, addMessage, setError, clearMessages } = websocketSlice.actions;

export default websocketSlice.reducer;
