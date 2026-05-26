// server/socket/handlers/sendMessage.js
const messageService = require('../../services/messageService');

module.exports = (io, socket) => {
  socket.on('sendMessage', async (data) => {
    try {
      const result = await messageService.sendMessage(data);

      const room = io.sockets.adapter.rooms.get(data.roomId);

      if (room) {
        console.log('ROOMS:',[...room]); // array of socketIds
      }
      
      io.to(data.roomId).emit('receiveMessage', result);
      socket.emit('messageSent', { 
        status: 'success', 
        messageId: result._id,
        timestamp: result.time
      });

      if (room && room.size > 1) {
        socket.to(data.roomId).emit('messageDelivered', {
          messageId: result._id,
          status: 'delivered'
        });
      }
    } catch (err) {
      console.log(`Error: ${err.message}`)
      socket.emit('error', err.message);
    }
  });
};