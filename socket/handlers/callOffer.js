module.exports = (io, socket) => {
    socket.on('callOffer', (data) => {
      socket.to(data.roomId).emit('incomingCall', {
          from: socket.id,
          fromName: data.fromName,
          offer: data.offer
      });
    });
};