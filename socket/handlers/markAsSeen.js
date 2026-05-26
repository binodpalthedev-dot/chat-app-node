// server/socket/handlers/markAsSeen.js

const Message = require('../../models/Message');
const mongoose = require('mongoose');

module.exports = (io, socket) => {
  // Backend - Socket listener
  socket.on('markMessageSeen', async (data, callback) => {
    try {
      const { messageIds, roomId } = data;
      
      console.log('[MARK-SEEN] Received:', { messageIds, roomId });
      
      // Update messages in DB
      const result = await Message.updateMany(
        { _id: { $in: messageIds }, userId: { $ne: socket.userId } },
        { status: 'seen' }
      );
      
      console.log('[MARK-SEEN] Updated:', result.modifiedCount);
      
      io.to(roomId).emit('messageSeen', {
        messageIds: messageIds,
        userId: socket.userId
      });
      
      console.log('[MARK-SEEN] Emitted messageSeen to room:', roomId);
      
      // Callback ko respond kar
      callback({ success: true, data: { updated: result.modifiedCount } });
    } catch (error) {
      console.error('[MARK-SEEN] Error:', error);
      callback({ success: false, message: error.message });
    }
  });
};