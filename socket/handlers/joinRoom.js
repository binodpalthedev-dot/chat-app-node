const rooms = require('../../store/rooms');
const chatService = require('../../services/chatService');
const messageService = require('../../services/messageService');

module.exports = (io, socket) => {
  socket.on('joinRoom', async({ roomId, users }) => {
    const room = await chatService.createRoom({ roomId, users });
    // join socket room
    socket.join(roomId);
    // get Messages from DB
    const messages = await messageService.getMessages(roomId);
    
    socket.emit('messagesLoaded', messages);
  });
};