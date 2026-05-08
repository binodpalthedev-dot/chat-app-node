require("dotenv").config({ quiet: true });
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser");

//Import Routes
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const initSocket = require('./config/socket');

const app = express();
app.use(cors({
    origin: "http://localhost:3000", // your frontend URL
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

const server = http.createServer(app);

mongoose.connect(process.env.MONGO)
.then(() => console.log(`MongoDB is Connected`))
.catch(() => console.log(`MongoDB is Not Connected`));

// Using Routes
app.use("/user", userRoutes);
app.use("/auth", authRoutes);

// Initialize socket
initSocket(server);

const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});