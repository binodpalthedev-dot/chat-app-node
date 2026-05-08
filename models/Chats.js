// server/models/Chats.js
const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      unique: true,  // Ye index create karta hai
      trim: true,
      lowercase: true
    },
    users: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      }
    ],
    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      default: null
    },
    isGroup: {
      type: Boolean,
      default: false
    },
    groupName: {
      type: String,
      required: function () {
        return this.isGroup;
      },
      default: null
    },
    groupImage: {
      type: String,
      default: null
    },
    description: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

// Performance optimization indexes (roomId nahi - unique se handle)
chatSchema.index({ users: 1 });
chatSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Chat", chatSchema);