// server/routes/userRoutes.js
const express = require("express");

const userRouter = express.Router();

const { addUser, getUsers, getUser, deleteUser, me } = require("../services/userServices");
const { authenticate } = require("../middleware/authMiddleware");

userRouter.post("/", authenticate, addUser);
userRouter.get("/", authenticate, getUsers);
userRouter.get("/:id", authenticate, getUser);
userRouter.delete("/:id", authenticate, deleteUser);
userRouter.get("/profile/me", authenticate ,me);

module.exports = userRouter;