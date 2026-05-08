const rooms = require('../../store/rooms');

module.exports = (socket) => {
  socket.on('getUsers', (roomId) => {
    const room = rooms.get(roomId);

    if (room) {
      socket.emit('usersList', room.users);
    }
  });
};