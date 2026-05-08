module.exports = (io, socket) => {

  socket.on('typing', ({ roomId, userName }) => {
    socket.to(roomId).emit('userTyping', userName);
  });

  socket.on('stopTyping', ({ roomId }) => {
    socket.to(roomId).emit('userStopTyping');
  });

};