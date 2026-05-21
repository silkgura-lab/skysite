const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.get("/", (req, res) => {

  const rooms = db.prepare("SELECT * FROM rooms").all();

  res.json(rooms);

});

router.get("/add", (req, res) => {

  const stmt = db.prepare(`
    INSERT INTO rooms
    (room_number, floor, room_type, capacity)
    VALUES (?, ?, ?, ?)
  `);

  stmt.run("102", "1", "NON AC", 3);

  res.send("Room Added Successfully");

});

module.exports = router;