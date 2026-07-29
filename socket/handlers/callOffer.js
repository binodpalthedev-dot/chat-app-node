const users = require('../../store/users');

module.exports = (io, socket) => {
  socket.on('callOffer', (data) => {
    // FIX 1: socket.to(roomId) sirf tab kaam karta hai jab receiver
    // ne us room mein joinRoom emit kiya ho (yaani chat kholi ho).
    // Call ke time receiver ne chat nahi kholi hoti — isliye room mein
    // join nahi hota aur incomingCall event milta hi nahi.
    // Solution: users Map se directly receiver ka socketId nikalo.

    const receiver = users.get(data.to);

    if (!receiver) {
      // callee offline hai
      socket.emit('callRejected', { reason: 'User is offline' });
      return;
    }

    // FIX 2: pehle `from: socket.id` bhej raha tha — ye socket.id hai
    // userId nahi. Receiver `callAnswer` mein `callIncoming.from` ko
    // `to` field mein use karta hai (callAnswer handler mein), aur
    // backend wahan bhi users Map se dhundega — to userId chahiye, socket.id nahi.
    const callerId = [...users.entries()]
      .find(([, v]) => v.socketId === socket.id)?.[0];

    io.to(receiver.socketId).emit('incomingCall', {
      from: callerId || socket.id,
      fromName: data.fromName,
      offer: data.offer,
      roomId: data.roomId, // FIX 3: roomId forward karo — frontend ko
                           // activeRoomRef set karne ke liye chahiye,
                           // receiver side pe bina chat khole
    });
  });
};