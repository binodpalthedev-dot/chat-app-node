const users = require('../../store/users');

module.exports = (io, socket) => {
    socket.on('callAnswer', (data) => {
        socket.to(data.roomId).emit('callAnswered', {
            answer: data.answer
        });
    });
};