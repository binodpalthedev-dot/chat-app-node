const messageService = require('../../services/messageService');

module.exports = (socket) => {
  socket.on('loadMessages', async (roomId) => {
    try {
      // Already existing getMessages use karo
      const messages = await messageService.getMessages(roomId);

      // Client ko messages bhej
      socket.emit('messagesLoaded', {
        success: true,
        data: messages,
        count: messages.length
      });

    } catch (err) {
      socket.emit('error', { 
        message: err.message,
        type: 'loadMessages'
      });
      console.error('loadMessages error:', err);
    }
  });
};