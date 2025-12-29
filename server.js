const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static("public"));

const games = {};

app.post("/api/update/:gameId", (req, res) => {
  const { gameId } = req.params;
  games[gameId] = { ...games[gameId], ...req.body };
  io.to(gameId).emit("update", games[gameId]);
  res.json({ ok: true });
});

io.on("connection", socket => {
  socket.on("join", gameId => socket.join(gameId));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Running on", PORT));
