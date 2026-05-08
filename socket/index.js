const joinRoom = require('./handlers/joinRoom');
const sendMessage = require('./handlers/sendMessage');
const disconnect = require('./handlers/disconnect');
const typing = require('./handlers/typing');
const loadMessages = require('./handlers/loadMessages');
const getUsers = require('./handlers/getUsers');
const registerUser = require('./handlers/registerUser');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log("User connected:", socket.id);

    registerUser(io,socket);
    joinRoom(io, socket);
    sendMessage(io, socket);
    typing(io, socket);
    // loadMessages(socket);
    // getUsers(socket);
    // disconnect(io, socket);
  });
};