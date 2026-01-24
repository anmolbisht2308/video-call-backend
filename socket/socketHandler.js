const roomService = require('../services/roomService');
const messageService = require('../services/messageService');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join-room', async (roomId, userId) => {
            console.log(`User ${userId} joined room ${roomId}`);
            socket.join(roomId);

            try {
                // Update DB with participation
                if (userId && userId !== 'user') { // Check if valid userId
                    await roomService.joinRoom(roomId, userId);
                }
            } catch (err) {
                console.error('Error joining room in DB:', err.message);
            }

            const room = io.sockets.adapter.rooms.get(roomId);
            const userCount = room ? room.size : 0;
            io.to(roomId).emit('room-users', userCount);

            socket.to(roomId).emit('user-connected', socket.id); // Send socket ID for WebRTC signaling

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

        // Chat messages
        socket.on('send-message', async ({ roomId, message, senderId }) => { // Expect senderId
            try {
                if (senderId) {
                    await messageService.saveMessage(roomId, senderId, message);
                }
            } catch (err) {
                console.error('Error saving message:', err.message);
            }

            const payload = {
                message,
                senderId: senderId || 'Anonymous',
                timestamp: new Date().toISOString(),
                isSelf: false
            };
            socket.to(roomId).emit('receive-message', payload);
        });
    });
};
