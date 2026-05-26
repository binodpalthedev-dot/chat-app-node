module.exports = (io, socket) => {
    socket.on('endCall', (data) => {
        socket.to(data.roomId).emit('callEnded');
    });
};