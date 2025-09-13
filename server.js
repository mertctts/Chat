const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

let onlineUsers = [];

io.on("connection", socket => {
  console.log("A user connected:", socket.id);

  socket.on("join", username => {
    socket.username = username;
    onlineUsers.push(username);
    io.emit("updateUsers", onlineUsers);
    io.emit("chatMessage", { user: "System", msg: `${username} joined the chat.` });
  });

  socket.on("chatMessage", msg => {
    io.emit("chatMessage", { user: socket.username, msg });
  });

  socket.on("disconnect", () => {
    if(socket.username){
      onlineUsers = onlineUsers.filter(u => u !== socket.username);
      io.emit("updateUsers", onlineUsers);
      io.emit("chatMessage", { user: "System", msg: `${socket.username} left the chat.` });
    }
  });
});

http.listen(PORT, () => console.log(`Server running on port ${PORT}`));
