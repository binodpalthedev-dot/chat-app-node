require("dotenv").config({ quiet: true });
const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser");

const upload = require("./middleware/uploadMiddleware");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const initSocket = require('./config/socket');

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://192.168.1.5:3000",
    "https://automaker-caramel-dancing.ngrok-free.dev"
  ],
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));

// ===== API ROUTES PEHLE =====
app.use("/user", userRoutes);
app.use("/auth", authRoutes);

app.post('/upload', upload.array('chat'), (req, res) => {
  const files = req.files.map((file) => ({
    url: `${req.protocol}://${req.get('host')}/uploads/rooms/${file.filename}`,
    name: file.filename,
    type: file.mimetype
  }));
  res.json({ success: true, files });
});

// ===== REACT BUILD =====
app.use(express.static(path.join(__dirname, "../client/build")));
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

const server = http.createServer(app);

mongoose.connect(process.env.MONGO)
  .then(() => console.log(`MongoDB is Connected`))
  .catch(() => console.log(`MongoDB is Not Connected`));

initSocket(server);

const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});