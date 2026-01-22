const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
    cors: {
        origin: "*", // Simplify for development, restrict for prod
        methods: ["GET", "POST"]
    }
});

// Basic Health Check
app.get('/', (req, res) => {
    res.send('Video Chat Server is running');
});

// Socket.IO Logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-room', (roomId, userId) => {
        // userId ignored, using socket.id
        console.log(`User ${socket.id} joined room ${roomId}`);
        socket.join(roomId);

        const room = io.sockets.adapter.rooms.get(roomId);
        const userCount = room ? room.size : 0;
        io.to(roomId).emit('room-users', userCount);

        socket.to(roomId).emit('user-connected', socket.id);

        socket.on('disconnect', () => {
            console.log(`User ${socket.id} disconnected`);
            socket.to(roomId).emit('user-disconnected', socket.id);

            const room = io.sockets.adapter.rooms.get(roomId);
            const userCount = room ? room.size : 0;
            io.to(roomId).emit('room-users', userCount);
        });
    });

    // Signaling messages
    socket.on('offer', (payload) => {
        io.to(payload.target).emit('offer', payload);
    });

    socket.on('answer', (payload) => {
        io.to(payload.target).emit('answer', payload);
    });

    socket.on('ice-candidate', (payload) => {
        io.to(payload.target).emit('ice-candidate', payload);
    });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
