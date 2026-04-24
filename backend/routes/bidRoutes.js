const express = require("express");
const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();


// PLACE BID
router.post("/place", verifyToken, (req, res) => {

    const { job_id, amount, proposal } = req.body;

    const sql = `
        INSERT INTO bids (job_id, freelancer_id, amount, proposal)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [job_id, req.user.id, amount, proposal],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Bid placed successfully"
            });

        }
    );

});


// GET BIDS FOR A JOB
router.get("/:jobId", verifyToken, (req, res) => {

    const sql = `
        SELECT bids.*, users.name, users.email
        FROM bids
        JOIN users ON bids.freelancer_id = users.id
        WHERE bids.job_id = ?
        ORDER BY bids.created_at DESC
    `;

    db.query(sql, [req.params.jobId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

module.exports = router;