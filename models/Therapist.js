const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const therapistSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            match: [/.+\@.+\..+/, "Please enter a valid email address"],
        },
        phone_number: {
            type: String,
        },
        category: {
            type: String,
        },
        therapist_gender: {
            type: String,
            enum: ["M", "F", "Other"],
        },

        title: {
            type: String,
            required: true,
        },
        education: {
            type: [String],
            required: true,
        },
        yoe: {
            type: Number,
            required: true,
            min: [0, "Years of experience cannot be negative"],
        },
        specialization: {
            type: [String],
            required: true,
        },
        specialization_original: {
            type: [String],
        },
        trained_in_trauma_work: {
            type: String,
            enum: ["Yes", "No"],
        },

        thoughts_on_counselling: {
            type: String,
            required: true,
        },
        therapy_approach: {
            type: String,
            required: true,
        },
        about: {
            type: String,
            // required: true,
        },
        image: {
            type: String,
            required: true,
            match: [
                /^https?:\/\/.*\.(jpg|jpeg|png|webp|avif|gif|svg)$/,
                "Please enter a valid image URL",
            ],
        },

        isInHouse: {
            type: Boolean,
        },

        age_range_of_clients: {
            type: String,
        },
        client_focus_ethnicity: {
            type: [String],
        },
        client_focus_religion: {
            type: [String],
        },
        client_focus_sexuality: {
            type: [String],
        },

        languages_known: {
            type: [String],
            required: true,
        },
        stars: {
            type: [Number],
            default: [],
            validate: {
                validator: function (v) {
                    return v.every((num) => num >= 1 && num <= 5);
                },
                message: "Stars should be numbers between 1 and 5",
            },
        },

        // Availability
        // Availability
        // Availability
        availability: {
            type: Map,
            of: [String],
            // "Monday": ["09:00-17:00"]
        },

        // Availability Overrides
        availability_overrides: {
            type: Map,
            of: [String],
            // "2024-05-25": ["10:00-12:00"] OR [] (for day off)
        },

        price: {
            type: Number,
        },
        order: {
            type: Number,
        },
        discounted_price: {
            type: Number,
        },
        currency_int: {
            type: String,
        },
        discounted_price_int: {
            type: Number,
        },
        price_int: {
            type: Number,
        },
        expert: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

const Therapist = mongoose.model("therapist", therapistSchema);

module.exports = Therapist;
