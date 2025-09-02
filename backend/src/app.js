import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import videocallRoutes from "./routes/videocall.routes.js";
import { verifyJwt } from "./middlewares/auth.middlewares.js";
import jwt from "jsonwebtoken";


dotenv.config();


const app = express();
const server = createServer(app);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173", credentials: true }));


// Mount routes that frontend expects
app.use("/api", authRoutes); // provides /api/register and /api/login
app.use("/api/v1/videocall", videocallRoutes);


// Error handler
app.use((err, req, res, next) => {
console.error(err);
const status = err.statusCode || err.status || 500;
const message = err.message || "Internal Server Error";
res.status(status).json({ message });
});


// ---------- Socket.IO Setup (auth via handshake.auth.token) ----------
const io = new SocketIOServer(server, {
cors: { origin: process.env.CORS_ORIGIN, methods: ["GET", "POST"] }
});


io.use((socket, next) => {
try {
const token = socket.handshake.auth && socket.handshake.auth.token;
if (!token) return next(new Error("Missing auth token"));
const payload = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
socket.user = payload;
next();
} catch (err) {
next(new Error("Unauthorized: invalid token"));
}
});


io.on("connection", (socket) => {
console.log("🔌 Socket connected:", socket.id, "user:", socket.user && socket.user.email);


// Relay events exactly as frontend expects
socket.on("offer", (offer) => {
socket.broadcast.emit("offer", offer);
});
});
export { app, server };