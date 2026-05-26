// server/services/sendMessageService.js

const Message = require('../models/Message');
const rooms = require('../store/rooms');
const users = require('../store/users');

const fs = require('fs');
const path = require('path');

exports.sendMessage = async ({ userId, message, roomId, files }) => {
  try {
    // Validation
    if ((!message || !message.trim()) && (!files || files.length === 0)) {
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
      files: files && files.length > 0 ? files : [],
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

// Messages fetch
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

// Messages fetch
exports.getMessage = async (messageId) => {
  try {
    const message = await Message.findById(messageId);
    return message;
  } catch (err) {
    throw err;
  }
};

// Message delete
exports.deleteMessage = async (messageId) => {
  try {
    await Message.findByIdAndDelete(messageId);
    return { success: true };
  } catch (err) {
    throw err;
  }
};

// Message edit
exports.editMessage = async (messageId, newText, newFiles = []) => {
  try {
    const message = await Message.findById(messageId);

    if (!message) {
      throw new Error('Message not found');
    }

    let updateData = { updatedAt: new Date() };

    // Agar newText aa raha hai to text update karo
    if (newText && newText.trim()) {
      updateData.text = newText.trim();
    }

    // Agar newFiles aa raha hai to files update karo
    if (newFiles && newFiles.length > 0) {
      // Pehle purane files delete karo
      if (message.files && message.files.length > 0) {
        message.files.forEach((file) => {
          try {
            const fileName = file.url.split('/').pop();
            const filePath = path.join(process.cwd(), 'uploads/rooms', fileName);
            
            console.log('[EDIT] Removing old file:', filePath);

            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
              console.log('[EDIT] Old file deleted:', fileName);
            }
          } catch (err) {
            console.error('[EDIT] Error deleting old file:', err.message);
          }
        });
      }
      
      updateData.files = newFiles;
    }

    // Update message in DB
    const updatedMessage = await Message.findByIdAndUpdate(
      messageId,
      updateData,
      { returnDocument: 'after' }
    );

    return updatedMessage;
  } catch (err) {
    throw err;
  }
};