const express = require("express");
const Subject = require("../models/Subject");

const router = express.Router();

// Create a new subject
router.post("/", async (req, res) => {
  try {
    const subject = new Subject({
      name: req.body.name,
      code: req.body.code,
      course: req.body.course,
      semester: req.body.semester,
      credits: req.body.credits,
    });

    const savedSubject = await subject.save();

    res.status(201).json(savedSubject);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});
// Get all subjects
router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.find();

    res.status(200).json(subjects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;