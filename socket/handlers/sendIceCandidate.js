module.exports = (io, socket) => {
    socket.on('sendIceCandidate', (data) => {
      socket.to(data.roomId).emit('iceCandidate', {
          candidate: data.candidate
      });
  });
};