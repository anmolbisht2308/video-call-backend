const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    therapistId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'therapist',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    slot: {
        type: String, // "09:00-10:00"
        required: true
    },
    phoneNumber: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    meetCode: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled'],
        default: 'scheduled'
    },
    answers: {
        type: Object, // Stores questionnaire answers
        default: {}
    }
}, {
    timestamps: true,
    collection: 'payments' // Explicitly mapping to 'payments' collection as requested
});

module.exports = mongoose.model('Booking', bookingSchema);
