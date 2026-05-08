const rooms = require('../../store/rooms');
const users = require('../../store/users');

module.exports = (io, socket) => {

  socket.on('disconnect', () => {

    const user = users.get(socket.id);
    if (!user) return;

    const room = rooms.get(user.roomId);

    if (room) {
      room.users = room.users.filter(u => u.id !== socket.id);

      io.to(user.roomId).emit('userLeft', {
        message: `${user.userName} left`,
        users: room.users
      });

      if (room.users.length === 0) {
        rooms.delete(user.roomId);
      }
    }

    users.delete(socket.id);
  });

};