const express = require("express");
const router = express.Router();
const SavedScholarship = require("../models/SavedScholarship");


// Save scholarship
router.post("/", async (req, res) => {
const saved = new SavedScholarship(req.body);
await saved.save();
res.json({ message: "Scholarship saved" });
});


module.exports = router;