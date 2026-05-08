const users = require('../../store/users');

module.exports = (io, socket) => {
    socket.on('registerUser', ({ userId, userName }) => {
        users.set(userId, {
            socketId: socket.id,
            userId: userId,
            userName
        });
        // console.log("Users:", users);
        io.emit("onlineUsers", Array.from(users.values()));

    });
};