import http from "node:http";
import { Server } from "socket.io";

const port = Number(process.env.PORT || 3001);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, service: "hamsa-socket" }));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Hamsa Socket Server is running");
});

const io = new Server(server, {
  cors: {
    origin: process.env.ALLOWED_ORIGIN ? process.env.ALLOWED_ORIGIN.split(",") : "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("join-room", (roomId) => {
    if (typeof roomId === "string" && roomId.trim()) {
      socket.join(roomId.trim());
    }
  });

  socket.on("encrypted-message", (payload) => {
    if (!payload?.roomId) return;
    socket.to(payload.roomId).emit("encrypted-message", payload);
  });
});

server.listen(port, () => {
  console.log(`Hamsa Socket Server listening on ${port}`);
});
