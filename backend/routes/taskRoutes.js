const express = require("express");

const db = require("../config/db");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", authMiddleware, (req, res) => {
  const {
    title,
    description,
    due_date,
    project_id,
    assigned_to,
  } = req.body;

  const sql =
    "INSERT INTO tasks(title,description,due_date,project_id,assigned_to) VALUES(?,?,?,?,?)";

  db.query(
    sql,
    [title, description, due_date, project_id, assigned_to],
    (err, result) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.json({
        message: "Task Created Successfully",
      });
    }
  );
});

router.get("/all", authMiddleware, (req, res) => {
  const sql = `
    SELECT tasks.*, users.name AS assigned_user
    FROM tasks
    LEFT JOIN users ON tasks.assigned_to = users.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});

router.put("/status/:id", authMiddleware, (req, res) => {
  const { status } = req.body;

  const sql = "UPDATE tasks SET status=? WHERE id=?";

  db.query(sql, [status, req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Task Status Updated",
    });
  });
});

module.exports = router;