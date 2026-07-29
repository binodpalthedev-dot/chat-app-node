const { Server } = require('socket.io');
const socketHandler = require('../socket');

module.exports = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "https://automaker-caramel-dancing.ngrok-free.dev",
    }
  });

  socketHandler(io);
};