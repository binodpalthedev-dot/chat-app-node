const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('callAnswer', (data) => {
    const receiver = users.get(data.to);
    if (!receiver) return;

    io.to(receiver.socketId).emit('callAnswered', {
      answer: data.answer
    });
  });
};