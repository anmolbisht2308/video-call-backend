const Message = require('../models/Message');

const saveMessage = async (roomId, senderId, content) => {
    const message = await Message.create({
        roomId,
        sender: senderId,
        content
    });
    return message;
};

const getMessages = async (roomId) => {
    return await Message.find({ roomId })
        .populate('sender', 'username')
        .sort({ createdAt: 1 });
};

module.exports = {
    saveMessage,
    getMessages
};
