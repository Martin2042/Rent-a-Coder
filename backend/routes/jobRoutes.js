const express = require("express");
const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE JOB (Only logged-in users)
router.post("/create", verifyToken, (req, res) => {

    const { title, description, budget, skills } = req.body;

    const sql = `
        INSERT INTO jobs (org_id, title, description, budget, skills)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [req.user.id, title, description, budget, skills],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Job created successfully"
            });
        }
    );
});

// GET ALL JOBS
router.get("/", (req, res) => {

    const sql = "SELECT * FROM jobs ORDER BY created_at DESC";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

module.exports = router;