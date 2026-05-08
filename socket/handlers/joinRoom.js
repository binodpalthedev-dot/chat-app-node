const rooms = require('../../store/rooms');
const chatService = require('../../services/chatService');
const sendMessageService = require('../../services/sendMessageService');

module.exports = (io, socket) => {
  socket.on('joinRoom', async({ roomId, users }) => {

    // console.log(`User ${JSON.stringify(users)} joining room ${roomId}`);

    const room = await chatService.createRoom({ roomId, users });
    // console.log(`Created Room is ${room}`);

    // join socket room
    socket.join(roomId);

    // create room if not exists
    // if (!rooms.has(roomId)) {
    //   rooms.set(roomId, {
    //     users: [],
    //     messages: []
    //   });
    // }
    // const room = rooms.get(roomId);

    // avoid duplicate users
    // const exists = room.users.find(u => u.userId === userId);

    // if (!exists) {
    //   room.users.push({
    //     userId,
    //     userName
    //   });
    // }

    // send current room users to this room
    // io.to(roomId).emit('roomUsers', {
    //   roomId,
    //   users: room.users
    // });

    // optional: notify others
    // socket.to(roomId).emit('userJoined', {
    //   message: `${userName} joined`,
    // });

    // send old messages (if any)
    const messages = await sendMessageService.getMessages(roomId);
    
    socket.emit('messagesLoaded', messages);

    // console.log("Rooms:", rooms);
  });
};