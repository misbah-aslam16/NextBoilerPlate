import store from '../store/store';
import { setConnected, setError } from '../store/slices/websocketSlice';

class WebSocketManager {
  constructor() {
    if (WebSocketManager.instance) {
      return WebSocketManager.instance;
    }
    this.socket = null;
    this.listeners = new Map();
    WebSocketManager.instance = this;
  }

  connect(url) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      return; // Already connected
    }
    this.socket = new WebSocket(url);
    this.socket.onopen = () => {
      console.log(`WebSocket connected to ${url}`);
      store.dispatch(setConnected(true));
      this.notifyListeners('open', null);
    };
    this.socket.onmessage = (event) => {
      console.log('WebSocket message:', event.data);
      this.notifyListeners('message', event.data);
    };
    this.socket.onclose = () => {
      console.log('WebSocket disconnected');
      store.dispatch(setConnected(false));
      this.notifyListeners('close', null);
    };
    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      store.dispatch(setError(error));
      this.notifyListeners('error', error);
    };
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
    }
  }

  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }

  addListener(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  removeListener(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  notifyListeners(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }
}

const websocketManager = new WebSocketManager();
export default websocketManager;
