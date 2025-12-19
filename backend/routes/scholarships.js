const express = require("express");
const router = express.Router();
const Scholarship = require("../models/Scholarship");

// Get all scholarships
router.get("/", async (req, res) => {
  const scholarships = await Scholarship.find();
  res.json(scholarships);
});

// ADD SAMPLE SCHOLARSHIPS (one-time use)
router.get("/add-sample", async (req, res) => {
  await Scholarship.insertMany([
    {
      name: "Central Government Merit Scholarship",
      provider: "Government of India",
      minMarks: 80,
      category: "General",
      amount: 50000,
    },
    {
      name: "SC/ST Education Support Scheme",
      provider: "State Government",
      minMarks: 60,
      category: "SC",
      amount: 40000,
    },
    {
      name: "OBC Student Scholarship",
      provider: "Private Trust",
      minMarks: 65,
      category: "OBC",
      amount: 30000,
    },
    {
      name: "Minority Community Scholarship",
      provider: "NGO",
      minMarks: 55,
      category: "ST",
      amount: 35000,
    },
  ]);

  res.send("Sample scholarships added");
});

module.exports = router;
