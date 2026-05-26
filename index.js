require("dotenv").config({ quiet: true });
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require("cookie-parser");

//Import Middleware
const upload = require("./middleware/uploadMiddleware");

//Import Routes
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const initSocket = require('./config/socket');

const app = express();

app.use('/uploads', express.static('uploads'));
// app.use(upload.any());
app.use(cors({
    origin: "http://localhost:3000", // your frontend URL
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.post(
  '/upload',
  upload.array('chat'),
  (req, res) => {

    const files = req.files.map(
      (file) => ({

        url:
          `${req.protocol}://` +
          `${req.get('host')}/uploads/rooms/` +
          `${file.filename}`,

        name: file.filename,

        type: file.mimetype

      })
    );

    res.json({

      success: true,

      files

    });

  }
);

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