// server/socket/handlers/deleteMessage.js
const messageService = require('../../services/messageService');

const fs = require('fs');
const path = require('path');

module.exports = (io, socket) => {
  socket.on('deleteMessage', async (data) => {
    try {
      const { messageId, roomId, userId } = data;
      
      console.log('[DELETE] Deleting message:', messageId);

      const message = await messageService.getMessage(messageId);

      if (!message) {
        console.error('Message not found');
        return;
      }
      // console.log("[Message Fetched]", message); return;

      // Only sender can delete
      if (message.userId.toString() !== userId) {
        console.error('Only sender can delete message');
        return;
      }

      // Delete files from server agar exist karte hain
      if (message.files && message.files.length > 0) {
        message.files.forEach((file) => {
          try {
            // Extract filename from URL
            // URL: http://localhost:5000/uploads/rooms/1779654945247-MERN_Stack_Final.pptx
            const fileName = file.url.split('/').pop();
            const filePath = path.join(process.cwd(), 'uploads/rooms', fileName);
            
            console.log('[DELETE] Removing file:', filePath);

            // Delete file from disk
            if (fs.existsSync(filePath)) {
              fs.unlinkSync(filePath);
              console.log('[DELETE] File deleted:', fileName);
            }
          } catch (err) {
            console.error('[DELETE] Error deleting file:', err.message);
          }
        });
      }

      // Delete message from DB
      await messageService.deleteMessage(messageId);
      console.log('[DELETE] Message deleted from DB:', messageId);

      // Broadcast to room
      io.to(roomId).emit('messageDeleted', {
        messageId,
        roomId
      });

      console.log('[DELETE] Broadcasted deletion to room:', roomId);

    } catch (error) {
      console.error('[DELETE] Error:', error);
      socket.emit('error', error.message);
    }
  });
};