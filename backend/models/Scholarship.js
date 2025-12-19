const mongoose = require("mongoose");


const scholarshipSchema = new mongoose.Schema({
name: String,
provider: String,
minMarks: Number,
category: String,
amount: Number,
});


module.exports = mongoose.model("Scholarship", scholarshipSchema);