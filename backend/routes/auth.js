const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


// Register student
router.post("/register", async (req, res) => {
const student = new Student(req.body);
await student.save();
res.json({ message: "Student registered" });
});


module.exports = router;