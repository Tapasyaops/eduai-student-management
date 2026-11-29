const express = require("express");
const Student = require("../models/Student");

const router = express.Router();

// Create a new student
router.post("/", async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      rollNumber: req.body.rollNumber,
      course: req.body.course,
      semester: req.body.semester,
    });

    const savedStudent = await student.save();

    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// Get all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;