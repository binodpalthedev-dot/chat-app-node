module.exports = (io, socket) => {
    socket.on('callRejected', (data) => {
        socket.to(data.roomId).emit('callRejected');
    });
};