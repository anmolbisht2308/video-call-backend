const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware'); // Assuming this exists
const { createBooking, getMyAppointments } = require('../controllers/bookingController');

router.post('/', protect, createBooking);
router.get('/my-appointments', protect, getMyAppointments);

module.exports = router;
