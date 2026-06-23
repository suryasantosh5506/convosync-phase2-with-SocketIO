require("dotenv").config();
const express = require("express");
const connectDB = require("./Connection/connectDB");
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes");
const userRoutes = require("./Routes/userRoutes");
const conversationRoutes = require("./Routes/conversationRoutes");
const { Server } = require("socket.io");
const { setIO } = require("./socket");
const onlineUsers = require("./onlineUsers");
const User = require("./models/UserModel");

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use("/api/auth/", authRoutes);
app.use("/api/users/", userRoutes);
app.use("/api/conversations/", conversationRoutes);

const PORT = process.env.PORT || 3000;

app.get("/test", (req, res) => {
  res.json({ message: "Server works" });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

setIO(io);

io.on("connection", (socket) => {
  console.log(`User ${socket.id} connected`);

  socket.on("addUser", (userId) => {
    onlineUsers[userId] = socket.id;
    console.log("Online Users:", onlineUsers);
    io.emit("onlineUsers", Object.keys(onlineUsers));
  });

  socket.on("typing", (recieverId) => {
    if (!onlineUsers[recieverId]) return;
    io.to(onlineUsers[recieverId]).emit("typing");
  });

  socket.on("stopTyping", (selectedUser) => {
    if (!onlineUsers[selectedUser]) return;
    io.to(onlineUsers[selectedUser]).emit("stopTyping");
  });

  socket.on("disconnect", async () => {
    for (const userId in onlineUsers) {
      if (onlineUsers[userId] === socket.id) {
        delete onlineUsers[userId];
        await User.findByIdAndUpdate(userId, { lastSeen: new Date() });
        break;
      }
    }
    io.emit("onlineUsers", Object.keys(onlineUsers));
  });
});
