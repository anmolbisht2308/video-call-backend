const express = require('express');
const router = express.Router();
const {
    getTherapists,
    getTherapistById
} = require('../controllers/therapistController');

router.get('/', getTherapists);
router.get('/:id', getTherapistById);

// Protected routes
const { protect } = require('../middleware/authMiddleware');
const { getTherapistProfile, createTherapistProfile, updateTherapistProfile } = require('../controllers/therapistController');

router.get('/profile/me', protect, getTherapistProfile); // Changed to /profile/me to avoid conflict with :id
router.post('/', protect, createTherapistProfile);
router.put('/profile/me', protect, updateTherapistProfile);

module.exports = router;
