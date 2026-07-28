const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();


// ==========================
// Middleware
// ==========================
app.use(cors());

app.use(express.json());



// ==========================
// Import Routes
// ==========================
const studentRoutes = require("./routes/studentRoutes");

const attendanceRoutes = require("./routes/attendanceRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const authRoutes = require("./routes/authRoutes");




// ==========================
// Use Routes
// ==========================

app.use("/api/students", studentRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/auth", authRoutes);




// ==========================
// MongoDB Connection
// ==========================

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB connected successfully");

})

.catch((error) => {

    console.log(
        "MongoDB connection error:",
        error
    );

});




// ==========================
// Home Route
// ==========================

app.get("/", (req, res) => {

    res.send(
        "Student Attendance Backend Running"
    );

});




// ==========================
// Start Server
// ==========================

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});