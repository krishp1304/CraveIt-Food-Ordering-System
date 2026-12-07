import express from "express";
import cors from "cors";
import { WebSocketServer } from "ws";
import connectDB from "./config/db.js";
import { seedDB } from "./seed.js";

import orderRoutes from "./routes/orderRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import cartRouter from "./routes/cartRoutes.js";

const app = express();

connectDB().then(() => {
    seedDB();
});

app.use(cors());
app.use(express.json());

// routes
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/cart", cartRouter);
app.use("/images", express.static('uploads'));

const server = app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// WebSocket Setup
const wss = new WebSocketServer({ server });

export const broadcast = (data) => {
    wss.clients.forEach((client) => {
        if (client.readyState === 1) { // 1 is OPEN
            client.send(JSON.stringify(data));
        }
    });
};

wss.on('connection', (ws) => {
    console.log("Admin connected to WebSocket");
});