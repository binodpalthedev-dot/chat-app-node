const fs = require("fs");
const path = require("path");
const multer = require("multer");

/* =========================
   CREATE UPLOADS FOLDER
========================= */
const folderPath = path.join(
  __dirname,
  '../uploads/rooms'
);

if (!fs.existsSync(folderPath)) {

  fs.mkdirSync(folderPath, {
    recursive: true
  });

}

/* =========================
   MULTER CONFIG
========================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, folderPath);
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

module.exports = upload;