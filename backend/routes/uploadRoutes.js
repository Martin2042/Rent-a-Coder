const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Storage Config
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    }

});

const upload = multer({ storage });

// Upload Route
router.post("/file", upload.single("file"), (req, res) => {

    res.json({
        message: "File uploaded successfully",
        file: req.file.filename
    });

});

module.exports = router;