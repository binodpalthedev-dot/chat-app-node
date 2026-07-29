const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('callRejected', (data) => {
    const receiver = users.get(data.to);
    if (!receiver) return;

    io.to(receiver.socketId).emit('callRejected');
  });
};