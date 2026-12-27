const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
const rooms = new Map();
app.use(express.static('public'));
app.get('/health', (_req, res) => res.json({ ok: true, game: 'Reino da Sorte Online' }));
io.on('connection', socket => {
  socket.on('join-room', ({ room, name }) => {
    room = String(room || 'ilha-1').slice(0, 18);
    name = String(name || 'Aventureiro').slice(0, 22);
    if (socket.data.room) socket.leave(socket.data.room);
    socket.data.room = room; socket.data.name = name; socket.join(room);
    if (!rooms.has(room)) rooms.set(room, new Map());
    rooms.get(room).set(socket.id, { id: socket.id, name });
    io.to(room).emit('room-state', { room, players: [...rooms.get(room).values()] });
    socket.to(room).emit('player-joined', { name });
  });
  socket.on('game-event', event => {
    const room = socket.data.room;
    if (!room || !event || !['attack','raid'].includes(event.type)) return;
    socket.to(room).emit('game-event', { name: socket.data.name || 'Jogador', type: event.type,
      message: event.type === 'raid' ? 'invadiu a ilha!' : 'atacou a ilha!' });
  });
  socket.on('disconnect', () => {
    const room = socket.data.room;
    if (!room || !rooms.has(room)) return;
    rooms.get(room).delete(socket.id);
    io.to(room).emit('room-state', { room, players: [...rooms.get(room).values()] });
    if (!rooms.get(room).size) rooms.delete(room);
  });
});
server.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('Reino da Sorte Online iniciado'));