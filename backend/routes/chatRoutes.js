const express = require("express");
const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();


// SEND MESSAGE
router.post("/send", verifyToken, (req, res) => {

    const { receiver_id, message } = req.body;

    const sql = `
        INSERT INTO messages (sender_id, receiver_id, message)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [req.user.id, receiver_id, message],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Message sent"
            });

        }
    );

});


// GET CHAT
router.get("/:userId", verifyToken, (req, res) => {

    const sql = `
        SELECT *
        FROM messages
        WHERE
        (sender_id = ? AND receiver_id = ?)
        OR
        (sender_id = ? AND receiver_id = ?)
        ORDER BY created_at ASC
    `;

    db.query(
        sql,
        [
            req.user.id,
            req.params.userId,
            req.params.userId,
            req.user.id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        }
    );

});

module.exports = router;