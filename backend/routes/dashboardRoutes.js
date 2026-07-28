const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Attendance = require("../models/Attendance");

const {
    authMiddleware,
    authorizeRoles
} = require("../middleware/authMiddleware");


// ==========================
// Dashboard Statistics
// ==========================
router.get(
    "/",
    authMiddleware,
    authorizeRoles("Admin", "Teacher", "Student"),
    async (req, res) => {

        try {

            // Total students
            const totalStudents = await Student.countDocuments();

            // Get all attendance records
            const attendance = await Attendance.find();

            // Count present students
            const presentStudents =
                attendance.filter(
                    (record) => record.status === "Present"
                ).length;

            // Count absent students
            const absentStudents =
                attendance.filter(
                    (record) => record.status === "Absent"
                ).length;

            // Calculate attendance percentage
            const totalAttendance =
                presentStudents + absentStudents;

            let attendancePercentage = "0%";

            if (totalAttendance > 0) {

                attendancePercentage =
                    (
                        (presentStudents / totalAttendance) * 100
                    ).toFixed(2) + "%";

            }

            res.json({

                totalStudents,
                presentStudents,
                absentStudents,
                attendancePercentage

            });

        } catch (error) {

            console.log(error);

            res.status(500).json({

                message: error.message

            });

        }

    }
);

module.exports = router;