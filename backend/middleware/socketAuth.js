import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    const cookieHeader = socket.handshake.headers.cookie || "";
    const cookieToken = cookieHeader
        .split(";")
        .find((item) => item.trim().startsWith("token="))
        ?.trim()
        .slice("token=".length);
    const authorization = socket.handshake.headers.authorization;
    const bearerToken = authorization?.startsWith("Bearer ")
        ? authorization.slice(7)
        : null;
    const token = socket.handshake.auth?.token || bearerToken || cookieToken;

    if (!token) {
        return next(new Error("Authentication required"));
    }

    if (!process.env.JWT_SECRET) {
        return next(new Error("JWT_SECRET is not configured"));
    }

    try {
        socket.data.user = jwt.verify(token, process.env.JWT_SECRET);
        return next();
    } catch {
        return next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;