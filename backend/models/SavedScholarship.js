const mongoose = require("mongoose");


const savedSchema = new mongoose.Schema({
studentId: String,
scholarshipId: String,
});


module.exports = mongoose.model("SavedScholarship", savedSchema);