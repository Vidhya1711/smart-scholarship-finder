const mongoose = require("mongoose");


const studentSchema = new mongoose.Schema({
name: String,
email: String,
marks: Number,
category: String,
});


module.exports = mongoose.model("Student", studentSchema);