const Therapist = require('../models/Therapist');

// @desc    Get all therapists with optional filtering
// @route   GET /api/therapists
// @access  Public
const getTherapists = async (req, res) => {
    try {
        const { category, minPrice, maxPrice, gender, specialized } = req.query;

        let query = {};

        if (category) {
            query.category = category;
        }

        if (gender) {
            query.therapist_gender = gender;
        }

        if (specialized) {
            query.specialization = { $in: [specialized] };
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const therapists = await Therapist.find(query).sort({ order: 1 });
        res.status(200).json(therapists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single therapist by ID
// @route   GET /api/therapists/:id
// @access  Public
const getTherapistById = async (req, res) => {
    try {
        const therapist = await Therapist.findById(req.params.id);
        if (therapist) {
            res.status(200).json(therapist);
        } else {
            res.status(404).json({ message: 'Therapist not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get current therapist profile (protected)
// @route   GET /api/therapists/me
// @access  Private
const getTherapistProfile = async (req, res) => {
    try {
        const therapist = await Therapist.findOne({ email: req.user.email });
        if (therapist) {
            res.status(200).json(therapist);
        } else {
            res.status(404).json({ message: 'Therapist profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new therapist profile
// @route   POST /api/therapists
// @access  Private
const createTherapistProfile = async (req, res) => {
    try {
        const existingTherapist = await Therapist.findOne({ email: req.user.email });
        if (existingTherapist) {
            return res.status(400).json({ message: 'Therapist profile already exists' });
        }

        const therapistData = {
            ...req.body,
            email: req.user.email, // Force email to match auth user
            name: req.body.name || req.user.username // Default name if not provided
        };

        const therapist = await Therapist.create(therapistData);
        res.status(201).json(therapist);
    } catch (error) {
        console.error("Create Profile Error:", error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update therapist profile
// @route   PUT /api/therapists/me
// @access  Private
const updateTherapistProfile = async (req, res) => {
    try {
        const therapist = await Therapist.findOne({ email: req.user.email });

        if (therapist) {
            // Prevent email update from here for security, use auth system for that
            delete req.body.email;

            Object.assign(therapist, req.body);

            const updatedTherapist = await therapist.save();
            res.status(200).json(updatedTherapist);
        } else {
            res.status(404).json({ message: 'Therapist profile not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getTherapists,
    getTherapistById,
    getTherapistProfile,
    createTherapistProfile,
    updateTherapistProfile
};
