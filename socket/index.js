const joinRoom = require('./handlers/joinRoom');
const sendMessage = require('./handlers/sendMessage');
const disconnect = require('./handlers/disconnect');
const typing = require('./handlers/typing');
const loadMessages = require('./handlers/loadMessages');
const getUsers = require('./handlers/getUsers');
const registerUser = require('./handlers/registerUser');
const callOffer = require('./handlers/callOffer');
const callAnswer = require('./handlers/callAnswer');
const sendIceCandidate = require('./handlers/sendIceCandidate');
const endCall = require('./handlers/endCall');
const callRejected = require('./handlers/callRejected');
const markAsSeen = require('./handlers/markAsSeen');
const deleteMessage = require('./handlers/deleteMessage');
const editMessage = require('./handlers/editMessage');

module.exports = (io) => {
  console.log("test")
  io.on('connection', (socket) => {
    registerUser(io,socket);
    joinRoom(io, socket);
    sendMessage(io, socket);
    typing(io, socket);
    callOffer(io, socket);
    callAnswer(io, socket);
    sendIceCandidate(io, socket);
    endCall(io, socket);
    callRejected(io, socket);
    markAsSeen(io, socket);
    deleteMessage(io, socket);
    editMessage(io, socket);

    // loadMessages(socket);
    // getUsers(socket);
    // disconnect(io, socket);
  });
};