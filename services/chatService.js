// server/services/chatService.js

const Chat = require('../models/Chats');

// Room/Chat create karo
exports.createRoom = async ({ roomId, users, isGroup = false, groupName = null, groupImage = null }) => {
  try {
    // Validation
    if (!roomId) {
      throw new Error('RoomId is required');
    }

    if (!users || users.length === 0) {
      throw new Error('Users are required');
    }

    // Check if room already exists
    const existingChat = await Chat.findOne({ roomId });
    if (existingChat) {
      return existingChat;
    }

    // Create room with roomId from React
    const room = await Chat.create({
      roomId: roomId,  // React se aa raha hai
      users: users,
      isGroup: isGroup,
      groupName: groupName,
      groupImage: groupImage
    });

    return room;

  } catch (err) {
    console.error('createRoom error:', err);
    throw err;
  }
};

// Room fetch karo
exports.getRoom = async (roomId) => {
  try {
    if (!roomId) {
      throw new Error('RoomId is required');
    }

    const room = await Chat.findOne({ roomId })
      .populate('users', 'userName email')
      .populate('lastMessage');
    
    if (!room) {
      return null;  // Room nahi hai to null return karo
    }

    return room;

  } catch (err) {
    console.error('getRoom error:', err);
    throw err;
  }
};