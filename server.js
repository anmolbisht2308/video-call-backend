const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const socketHandler = require('./socket/socketHandler');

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

// Initialize Socket Logic
socketHandler(io);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
