const express = require("express");

const db = require("../config/db");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", authMiddleware, (req, res) => {
  const { title, description } = req.body;

  const created_by = req.user.id;

  const sql =
    "INSERT INTO projects(title,description,created_by) VALUES(?,?,?)";

  db.query(sql, [title, description, created_by], (err, result) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Project Created Successfully",
    });
  });
});

router.get("/all", authMiddleware, (req, res) => {
  const sql = "SELECT * FROM projects";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});

module.exports = router;