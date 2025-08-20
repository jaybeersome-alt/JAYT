const express = require("express");
const multer = require("multer");
const path = require("path");
const Video = require("../models/Video");
const fs = require("fs");

const router = express.Router();

const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get("/", (req, res) => {
  Video.getAll((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.get("/:id", (req, res) => {
  Video.getById(req.params.id, (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Video not found" });
    res.json(row);
  });
});

router.post("/upload", upload.single("video"), (req, res) => {
  const { title, type } = req.body;
  if (!req.file) return res.status(400).json({ error: "No video uploaded" });

  Video.create(title, req.file.filename, type, (err, video) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Upload successful", video });
  });
});

module.exports = router;
