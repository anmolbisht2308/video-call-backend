const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const socketHandler = require('./socket/socketHandler');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);

app.use(cors({
    origin: 'http://localhost:3000', // Allow frontend
    credentials: true // Allow cookies
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/therapists', require('./routes/therapistRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

// Basic Health Check
app.get('/', (req, res) => {
    res.send('Video Chat Server is running');
});

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Initialize Socket Logic
socketHandler(io);

// Error Handling Middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
