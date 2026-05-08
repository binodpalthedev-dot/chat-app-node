const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  members: [
    {
      type: String, // userId
      required: true
    }
  ],
  lastMessage: {
    text: String,
    senderId: String,
    time: Date
  }
}, { timestamps: true });

module.exports = mongoose.model('Conversation', conversationSchema);