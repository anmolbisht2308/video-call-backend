const User = require('../models/User');
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');

const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });

    res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
    });
};

const register = async (userData, res) => {
    const { username, email, password, role } = userData;

    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new Error('User already exists');
    }

    const user = await User.create({
        username,
        email,
        password,
        role: role || 'client' // Default to client
    });

    if (user) {
        generateToken(res, user._id);
        return {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        };
    } else {
        throw new Error('Invalid user data');
    }
};

const login = async (email, password, res) => {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        generateToken(res, user._id);
        return {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        };
    } else {
        throw new Error('Invalid email or password');
    }
};

const logout = (res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });
};

module.exports = {
    register,
    login,
    logout
};
