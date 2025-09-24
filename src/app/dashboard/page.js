'use client';

import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';
import { io } from 'socket.io-client';

export default function Dashboard() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const { isConnected, messages, error, connect, disconnect, sendMessage } = useWebSocket();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Set up WebSocket connection
    const newSocket = io('http://localhost:3001'); // Adjust URL as needed
    setSocket(newSocket);

    newSocket.on('notification', (data) => {
      setNotifications((prev) => [...prev, data]);
    });

    return () => newSocket.close();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  if (!isAuthenticated) {
    return <div>Redirecting...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Dashboard Content</h2>
            <p className="text-gray-600">This is your dashboard. Add your content here.</p>
            {notifications.length > 0 && (
              <div className="mt-4">
                <h3 className="text-md font-medium text-gray-900">Notifications:</h3>
                <ul className="list-disc list-inside">
                  {notifications.map((notif, index) => (
                    <li key={index} className="text-gray-600">{notif.message}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="mt-8 border-4 border-dashed border-gray-200 rounded-lg p-4">
            <h2 className="text-lg font-medium text-gray-900 mb-4">WebSocket Testing</h2>
            <div className="mb-4">
              <button
                onClick={() => connect('ws://echo.websocket.org')}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 mr-2"
              >
                Connect to Test Server
              </button>
              <button
                onClick={disconnect}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 mr-2"
              >
                Disconnect
              </button>
              <button
                onClick={() => sendMessage({ message: 'Hello WebSocket!' })}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Send Message
              </button>
            </div>
            <div className="text-gray-600">
              <p>Connected: {isConnected ? 'Yes' : 'No'}</p>
              {error && <p className="text-red-600">Error: {error}</p>}
              {messages.length > 0 && (
                <div>
                  <h3 className="text-md font-medium text-gray-900">Messages:</h3>
                  <ul className="list-disc list-inside">
                    {messages.map((msg, index) => (
                      <li key={index} className="text-gray-600">{JSON.stringify(msg)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
