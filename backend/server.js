const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/authMiddleware");
const chatRoutes = require("./routes/chatRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/chat", chatRoutes);
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Rent a Coder API Running...");
});


// ADD THE DASHBOARD ROUTE HERE
app.get("/api/dashboard", verifyToken, (req, res) => {

    res.json({
        message: "Welcome to dashboard",
        user: req.user
    });

});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const jobRoutes = require("./routes/jobRoutes");
app.use("/api/jobs", jobRoutes);
const bidRoutes = require("./routes/bidRoutes");
app.use("/api/bids", bidRoutes);
const uploadRoutes = require("./routes/uploadRoutes");
app.use("/api/upload", uploadRoutes);