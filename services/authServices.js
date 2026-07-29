const User = require("../models/Users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = await User.findOne({ email });

        if(!userData) {
            return res.status(400).json({
                success: false,
                message: "Credentials is wrong!"
            });
        }

        const comparedPassword = await bcrypt.compare(password, userData.password)
        if(!comparedPassword) {
            return res.status(400).json({
                success: false,
                message: "Credentials is wrong!"
            });
        }

        const token = jwt.sign(
            {
                id: userData._id,
                username: userData.username,
                role: userData.role,
            },
            process.env.JWT_SECRET,
            {"expiresIn":"1h"}
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 1000
        });

        const user = userData.toObject();
        delete user.password;

        return res.status(200).json({
            success: true,
            message: "Logged In Successful!",
            token:token,
            userData: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Something wrong!"
        })
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({
            success: true,
            message: "Logged Out Successful!",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Something wrong!"
        })
    }
};