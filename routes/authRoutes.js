const express = require("express");

const authRouter = express.Router();

const { login, logout } = require("../services/authServices");

authRouter.post("/login", login);
authRouter.post("/logout", logout);

module.exports = authRouter;