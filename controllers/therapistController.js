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

module.exports = {
    getTherapists,
    getTherapistById
};
