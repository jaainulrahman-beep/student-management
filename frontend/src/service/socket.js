import { io } from "socket.io-client";

// Connect React to backend
const socket = io("http://localhost:5000", {
  withCredentials: true,
  autoConnect: false,
});

export const connectSocket = (token) => {
  if (!token) {
    throw new Error("Cannot connect Socket.IO without an authentication token");
  }

  socket.auth = { token };
  socket.connect();
};

export default socket;