const roomService = require('../services/roomService');

// @desc    Create a new room (Therapist only)
// @route   POST /api/rooms
// @access  Private (Therapist)
const createRoom = async (req, res) => {
    try {
        const room = await roomService.createRoom(req.user);
        res.status(201).json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Join a room (track participation)
// @route   POST /api/rooms/join
// @access  Private
const joinRoom = async (req, res) => {
    try {
        const { roomId } = req.body;
        const room = await roomService.joinRoom(roomId, req.user._id);
        res.status(200).json(room);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// @desc    Get user meeting history
// @route   GET /api/rooms/history
// @access  Private
const getHistory = async (req, res) => {
    try {
        const history = await roomService.getUserHistory(req.user._id);
        res.status(200).json(history);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createRoom,
    joinRoom,
    getHistory
};
