// server/socket/handlers/editMessage.js
const messageService = require('../../services/messageService');

module.exports = (io, socket) => {
  socket.on('editMessage', async (data) => {
    try {
      const { messageId, roomId, userId, message, files } = data;
      
      console.log('[EDIT] Editing message:', messageId);

      const msg = await messageService.getMessage(messageId);

      if (!msg) {
        console.error('Message not found');
        return;
      }

      // Only sender can edit
      if (msg.userId.toString() !== userId) {
        console.error('Only sender can edit message');
        return;
      }

      // Validation - text ya file dono empty nahi ho sakte
      if ((!message || !message.trim()) && (!files || files.length === 0)) {
        console.error('Message cannot be empty');
        return;
      }

      // Update message in DB
      const updatedMessage = await messageService.editMessage(
        messageId, 
        message || '', 
        files || []
      );
      console.log('[EDIT] Message updated in DB:', messageId);

      // Broadcast to room
      io.to(roomId).emit('messageEdited', {
        messageId,
        message: updatedMessage.text,
        files: updatedMessage.files,
        roomId,
        updatedAt: updatedMessage.updatedAt
      });

      console.log('[EDIT] Broadcasted edit to room:', roomId);

    } catch (error) {
      console.error('[EDIT] Error:', error);
      socket.emit('error', error.message);
    }
  });
};