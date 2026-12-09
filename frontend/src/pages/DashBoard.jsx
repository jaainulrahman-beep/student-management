import { useEffect } from "react";
import socket from "../service/socket.js";
function Dashboard() {
useEffect(() => {
  const handleConnect = () => {
    console.log("Connected to server with ID:", socket.id);
  };

  const handleConnectError = (error) => {
    console.error("Connection error:", error.message);
  };

  socket.on("connect", handleConnect);
  socket.on("connect_error", handleConnectError);

  if (socket.connected) {
    handleConnect();
  }

  return () => {
    socket.off("connect", handleConnect);
    socket.off("connect_error", handleConnectError);
  };
},[]);

return (
  <div>
    <h1>Student Dashboard</h1>
    <p>Welcome to Student Management System!</p>
    <p>Check the browser console for Socket.IO connection</p>
  </div>
);
}
export default Dashboard;