const messageService = require('../../services/messageService');
const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('sendMessage', async (data) => {
    try {
      const result = await messageService.sendMessage(data);

      const room = io.sockets.adapter.rooms.get(data.roomId);

      if (room) {
        console.log('ROOMS:', [...room]);
      }

      // sender ko hamesha message milega
      io.to(data.roomId).emit('receiveMessage', result);

      socket.emit('messageSent', {
        status: 'success',
        messageId: result._id,
        timestamp: result.time
      });

      // FIX: agar receiver room mein join nahi hua (chat nahi kholi),
      // to direct socketId pe bhi emit karo taaki message mile
      const roomSockets = room ? [...room] : [];
      const receiverEntry = [...users.entries()].find(([uid, u]) => {
        return u.socketId !== socket.id && !roomSockets.includes(u.socketId);
      });

      // room mein 1 se zyada hain to delivered emit karo
      if (room && room.size > 1) {
        socket.to(data.roomId).emit('messageDelivered', {
          messageId: result._id,
          status: 'delivered'
        });
      }

      // receiver room mein nahi tha — direct emit
      if (receiverEntry) {
        const [, receiverUser] = receiverEntry;

        // check: kya ye message usi room ka hai jisme receiver hona chahiye
        const roomUsers = data.roomId.split('_');
        if (roomUsers.includes(receiverUser.userId)) {
          io.to(receiverUser.socketId).emit('receiveMessage', result);
          io.to(receiverUser.socketId).emit('messageDelivered', {
            messageId: result._id,
            status: 'delivered'
          });
        }
      }

    } catch (err) {
      console.log(`Error: ${err.message}`);
      socket.emit('error', err.message);
    }
  });
};