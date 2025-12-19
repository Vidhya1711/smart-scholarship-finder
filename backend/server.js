const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/scholarships", require("./routes/scholarships"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/saved", require("./routes/saved"));


// Test route
app.get("/", (req, res) => {
res.send("Smart Scholarship Finder Backend is Running");
});


// MongoDB connection
mongoose
.connect("mongodb://127.0.0.1:27017/smart_scholarship")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.error(err));


// Start server
const PORT = 5000;
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});