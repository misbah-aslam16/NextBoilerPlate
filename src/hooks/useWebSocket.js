import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import websocketManager from '../utils/websocketManager';
import { addMessage, clearMessages } from '../store/slices/websocketSlice';

export const useWebSocket = () => {
  const dispatch = useDispatch();
  const { isConnected, messages, error } = useSelector((state) => state.websocket);

  const sendMessage = (data) => {
    websocketManager.send(data);
  };

  const clearMessagesAction = () => {
    dispatch(clearMessages());
  };

  useEffect(() => {
    const handleMessage = (data) => dispatch(addMessage(data));
    websocketManager.addListener('message', handleMessage);
    return () => websocketManager.removeListener('message', handleMessage);
  }, [dispatch]);

  return {
    isConnected,
    messages,
    error,
    sendMessage,
    clearMessages: clearMessagesAction,
  };
};
