const express = require("express");
const cors = require("cors");
const db = require("./db"); // MySQL / RDS connection

const app = express();
app.use(cors());
app.use(express.json());

// TEST
app.get("/", (req, res) => {
  res.send("Server running");
});

// 🔹 GET USERS
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// 🔹 POST USER (ADD)
app.post("/api/users/add", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name & Email required" });
  }

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User added",
        id: result.insertId,
      });
    }
  );
});

app.listen(5000, () => {
  console.log("🚀 Backend running on port 5000");
});
