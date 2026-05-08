// server/services/sendMessageService.js

const Message = require('../models/Message');
const rooms = require('../store/rooms');
const users = require('../store/users');

exports.sendMessage = async ({ userId, message, roomId }) => {
  try {
    // Validation
    if (!message || !message.trim()) {
      throw new Error('Message cannot be empty');
    }

    if (!userId || !roomId) {
      throw new Error('UserId and RoomId are required');
    }

    // User check
    const user = users.get(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // DB mein save karo
    const savedMessage = await Message.create({
      roomId: roomId,
      userId: userId,
      name: user.userName,
      text: message.trim(),
      status: 'sent',
      createdAt: new Date()
    });

    // Memory store mein push karo (optional)
    // room.messages.push(savedMessage);

    // Return saved message
    return savedMessage;

  } catch (err) {
    console.error('sendMessageService error:', err);
    throw err; // Handler ko error bhej
  }
};

// Agar messages fetch karne ho
exports.getMessages = async (roomId) => {
  try {
    const messages = await Message.find({ roomId })
      .sort({ createdAt: -1 })
      .limit(50);
    return messages;
  } catch (err) {
    throw err;
  }
};

// Agar message delete karne ho
exports.deleteMessage = async (messageId, userId) => {
  try {
    const message = await Message.findById(messageId);
    
    if (message.userId.toString() !== userId) {
      throw new Error('Unauthorized to delete this message');
    }
    
    await Message.findByIdAndDelete(messageId);
    return { success: true };
  } catch (err) {
    throw err;
  }
};