const express = require('express');
const router = express.Router();
const {
    createRoom,
    joinRoom,
    getHistory
} = require('../controllers/roomController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createRoom);
router.post('/join', protect, joinRoom);
router.get('/history', protect, getHistory);

module.exports = router;
