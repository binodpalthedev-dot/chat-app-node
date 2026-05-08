// server/socket/handlers/sendMessage.js
const sendMessageService = require('../../services/sendMessageService');

module.exports = (io, socket) => {
  socket.on('sendMessage', async (data) => {
    try {
      // ✅ Handler sirf socket event handle kare
      const result = await sendMessageService.sendMessage(data);
      console.log(data);

      const room = io.sockets.adapter.rooms.get(data.roomId);

      if (room) {
        console.log([...room]); // array of socketIds
      }
      
      // ✅ Socket logic yahan
      io.to(data.roomId).emit('receiveMessage', result);
      // socket.emit('messageSent', { status: 'success', messageId: result._id });
      
    } catch (err) {
      console.log(`Error: ${err.message}`)
      socket.emit('error', err.message);
    }
  });
};