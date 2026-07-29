const users = require('../../store/users');
const Chat = require('../../models/Chats');

module.exports = (io, socket) => {
  socket.on('registerUser', async ({ userId, userName }) => {
    // online users Map mein store karo
    users.set(userId, {
      socketId: socket.id,
      userId: userId,
      userName
    });

    io.emit('onlineUsers', Array.from(users.values()));

    // FIX: user ke saare existing rooms MongoDB se fetch karo
    // aur socket ko automatically join karwa do.
    // Isse bina chat khole bhi messages aur calls dono kaam karenge —
    // kyunki socket pehle se har room mein joined hoga.
    try {
      const chats = await Chat.find({ users: userId });

      chats.forEach((chat) => {
        socket.join(chat.roomId);
      });

      console.log(`[registerUser] ${userName} joined ${chats.length} rooms automatically`);
    } catch (err) {
      console.error('[registerUser] auto-join rooms error:', err.message);
    }
  });
};