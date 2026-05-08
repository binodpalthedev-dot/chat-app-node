const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

exports.saveMessage = async ({ roomId, senderId, text }) => {
  const message = await Message.create({
    roomId,
    senderId,
    text
  });

  await Conversation.findByIdAndUpdate(roomId, {
    lastMessage: {
      text,
      senderId,
      time: new Date()
    }
  });

  return message;
};

exports.getMessages = async (roomId) => {
  return await Message.find({ roomId }).sort({ time: 1 });
};