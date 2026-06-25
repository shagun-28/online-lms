import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';

let socket;

export function useSocket(onNotification) {
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) return;

    socket = io('http://localhost:5000'); // your backend's base URL, no /api
    socket.emit('register', user.id);
    socket.on('notification', onNotification);

    return () => socket.disconnect();
  }, [user]);
}