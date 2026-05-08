const { Server } = require('socket.io');
const socketHandler = require('../socket');

module.exports = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    }
  });

  socketHandler(io);
};