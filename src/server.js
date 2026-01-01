require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const { errorHandler } = require("./middleware/error.middleware");
const { apiLimiter } = require("./middleware/rateLimit.middleware");

// Routes
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const notificationRoutes = require("./routes/notification.routes");
const adminRoutes = require("./routes/admin.routes");

// Connect DB
connectDB();

const app = express();

/* ======================
   MIDDLEWARE
====================== */
app.use(helmet());
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use("/api", apiLimiter);

/* ======================
   ROUTES
====================== */
app.get("/", (req, res) => {
  res.send("NetLyfe backend running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admin", adminRoutes);

/* ======================
   ERROR HANDLER
====================== */
app.use(errorHandler);

/* ======================
   SERVER + SOCKET.IO
====================== */
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("📱 Client connected:", socket.id);

  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
  });

  socket.on("sendMessage", ({ roomId, message }) => {
    io.to(roomId).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("📴 Client disconnected");
  });
});

/* ======================
   START SERVER
====================== */
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
