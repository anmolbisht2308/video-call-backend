const Booking = require('../models/Booking');
const Therapist = require('../models/Therapist');
const User = require('../models/User'); // If needed for validation

// Helper to generate meet code
const generateMeetCode = () => {
    // Format: "abc-def-ghi"
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    const segment = () => {
        let str = '';
        for (let i = 0; i < 3; i++) {
            str += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return str;
    };
    return `${segment()}-${segment()}-${segment()}`;
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    try {
        const { therapistId, date, slot, phoneNumber, amount, answers } = req.body;

        // Basic validation
        if (!therapistId || !date || !slot || !phoneNumber || !amount) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Generate unique meet code
        let meetCode = generateMeetCode();
        // Ensure uniqueness (simple check)
        let existing = await Booking.findOne({ meetCode });
        while (existing) {
            meetCode = generateMeetCode();
            existing = await Booking.findOne({ meetCode });
        }

        const booking = await Booking.create({
            userId: req.user._id,
            therapistId,
            date: new Date(date),
            slot,
            phoneNumber,
            amount,
            answers,
            meetCode
        });

        res.status(201).json(booking);
    } catch (error) {
        console.error("Create Booking Error:", error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my appointments (for Client or Therapist)
// @route   GET /api/bookings/my-appointments
// @access  Private
const getMyAppointments = async (req, res) => {
    try {
        let query = {};

        // If user is a therapist, find bookings where they are the therapist
        // If user is a client, find bookings where they are the user
        // We can check user role or just check both fields match ID

        // Ideally, we check the role. Let's assume req.user is populated from auth middleware
        if (req.user.role === 'therapist') {
            // Find therapist profile first
            const therapist = await Therapist.findOne({ email: req.user.email });
            if (therapist) {
                query = { therapistId: therapist._id };
            } else {
                // Fallback if therapist profile not found (shouldn't happen for valid therapist)
                return res.status(404).json({ message: "Therapist profile not found" });
            }
        } else {
            query = { userId: req.user._id };
        }

        // Fetch bookings and populate details
        const bookings = await Booking.find(query)
            .sort({ date: 1 }) // Sort by date ascending (upcoming first)
            .populate('userId', 'username email')
            .populate('therapistId', 'name title image');

        res.status(200).json(bookings);

    } catch (error) {
        console.error("Get Appointments Error:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getMyAppointments
};
