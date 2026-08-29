require("dotenv").config();

const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
const path = require("path");

const authRoutes = require("./routes/auth");
const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Chat server is running" });
});

io.on("connection", (socket) => {
  socket.on("joinChat", (username) => {
    socket.username = username || "Guest";
    socket.broadcast.emit("systemMessage", `${socket.username} joined the chat`);
  });

  socket.on("sendMessage", async ({ username, text }) => {
    if (!text || !text.trim()) return;

    const message = await Message.create({
      username: username || "Guest",
      text: text.trim()
    });

    io.emit("receiveMessage", {
      username: message.username,
      text: message.text,
      createdAt: message.createdAt
    });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      socket.broadcast.emit("systemMessage", `${socket.username} left the chat`);
    }
  });
});

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.warn("MONGODB_URI not set. Server will run without database connection.");
  } else {
    try {
      await mongoose.connect(mongoUri);
      console.log("MongoDB connected");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
    }
  }

  const port = process.env.PORT || 3000;
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

if (require.main === module) startServer();

module.exports = { app, server, io };