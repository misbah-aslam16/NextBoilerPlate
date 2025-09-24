'use client';

import { Provider } from 'react-redux';
import { store } from '../store/store';
import { useEffect } from 'react';
import websocketManager from '../utils/websocketManager';
import { useDispatch } from 'react-redux';
import { setConnected, addMessage, setError } from '../store/slices/websocketSlice';
import { ThemeProvider } from '../providers/ThemeProvider';

function WebSocketProvider({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    // Replace 'ws://localhost:8080' with your WebSocket server URL
    websocketManager.connect('ws://localhost:8080');

    const handleOpen = () => dispatch(setConnected(true));
    const handleMessage = (data) => dispatch(addMessage(data));
    const handleError = (error) => dispatch(setError(error));

    websocketManager.addListener('open', handleOpen);
    websocketManager.addListener('message', handleMessage);
    websocketManager.addListener('error', handleError);

    return () => {
      websocketManager.removeListener('open', handleOpen);
      websocketManager.removeListener('message', handleMessage);
      websocketManager.removeListener('error', handleError);
      websocketManager.disconnect();
    };
  }, [dispatch]);

  return <>{children}</>;
}

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <WebSocketProvider>{children}</WebSocketProvider>
      </ThemeProvider>
    </Provider>
  );
}
