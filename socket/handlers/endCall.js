const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('endCall', (data) => {
    const receiver = users.get(data.to);
    if (!receiver) return;

    io.to(receiver.socketId).emit('callEnded');
  });
};