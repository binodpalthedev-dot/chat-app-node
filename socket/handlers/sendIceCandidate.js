const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('sendIceCandidate', (data) => {
    const receiver = users.get(data.to);
    if (!receiver) return;

    io.to(receiver.socketId).emit('iceCandidate', {
      candidate: data.candidate
    });
  });
};