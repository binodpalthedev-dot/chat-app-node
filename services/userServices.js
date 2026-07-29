// server/services/userServices.js
const User = require("../models/Users");
const Chat = require("../models/Chats");

exports.addUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        await User.create({ username, email, password });
        return res.status(200).json({
            success: true,
            message: "User has been added"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const loggedInUserId = req.user.id || req.user._id;

        // saare users fetch karo (logged in user ko chhodke)
        const userList = await User.find({ _id: { $ne: loggedInUserId } })
            .sort({ createdAt: -1 })
            .lean();

        // logged in user ke saare chats fetch karo with lastMessage populated
        const chats = await Chat.find({ users: loggedInUserId })
            .populate('lastMessage')
            .lean();

        // roomId → lastMessage ka map banao for O(1) lookup
        const lastMessageMap = {};
        chats.forEach((chat) => {
            if (chat.lastMessage) {
                lastMessageMap[chat.roomId] = chat.lastMessage;
            }
        });

        // har user ke saath unka lastMessage attach karo
        const usersWithLastMessage = userList.map((u) => {
            const roomId = [loggedInUserId.toString(), u._id.toString()]
                .sort()
                .join('_');

            return {
                ...u,
                lastMessage: lastMessageMap[roomId] || null,
            };
        });

        // lastMessage time ke basis pe sort karo (recent chat pehle)
        usersWithLastMessage.sort((a, b) => {
            const timeA = a.lastMessage?.time ? new Date(a.lastMessage.time) : new Date(0);
            const timeB = b.lastMessage?.time ? new Date(b.lastMessage.time) : new Date(0);
            return timeB - timeA;
        });

        return res.status(200).json({
            success: true,
            message: "User has been fetched!",
            data: usersWithLastMessage
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            data: []
        });
    }
};

exports.getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userList = await User.findById(id);
        return res.status(200).json({
            success: true,
            message: "User data has been fetched!",
            data: userList
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            data: []
        });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndDelete(id);
        return res.status(200).json({
            success: true,
            message: "User data has been deleted!",
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong!",
            data: []
        });
    }
};

exports.me = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: req.user,
        message: "Profie detail!",
    });
}