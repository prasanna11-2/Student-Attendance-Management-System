const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

const {
    authMiddleware,
    authorizeRoles
} = require("../middleware/authMiddleware");


// ==========================
// Add Student
// Admin Only
// ==========================
router.post(
    "/",
    authMiddleware,
    authorizeRoles("Admin"),
    async (req, res) => {

        try {

            const student = new Student(req.body);

            await student.save();

            res.status(201).json({
                message: "Student added successfully",
                student
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// ==========================
// Get All Students
// Admin + Teacher
// ==========================
router.get(
    "/",
    authMiddleware,
    authorizeRoles("Admin", "Teacher"),
    async (req, res) => {

        try {

            const students = await Student.find();

            res.json(students);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// ==========================
// Get Student By ID
// Admin + Teacher + Student
// ==========================
router.get(
    "/:id",
    authMiddleware,
    authorizeRoles("Admin", "Teacher", "Student"),
    async (req, res) => {

        try {

            const student = await Student.findById(req.params.id);

            if (!student) {

                return res.status(404).json({
                    message: "Student not found"
                });

            }

            res.json(student);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// ==========================
// Update Student
// Admin Only
// ==========================
router.put(
    "/:id",
    authMiddleware,
    authorizeRoles("Admin"),
    async (req, res) => {

        try {

            const student = await Student.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!student) {

                return res.status(404).json({
                    message: "Student not found"
                });

            }

            res.json({
                message: "Student updated successfully",
                student
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);


// ==========================
// Delete Student
// Admin Only
// ==========================
router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("Admin"),
    async (req, res) => {

        try {

            const student = await Student.findByIdAndDelete(
                req.params.id
            );

            if (!student) {

                return res.status(404).json({
                    message: "Student not found"
                });

            }

            res.json({
                message: "Student deleted successfully"
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }

    }
);
module.exports = router;