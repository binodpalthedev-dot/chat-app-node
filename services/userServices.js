// server/services/userServices.js
const User = require("../models/Users")

exports.addUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        await User.create({username, email, password });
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
        const userList = await User.find().sort({createdAt: -1});
        return res.status(200).json({
            success: true,
            message: "User has been fetched!",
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