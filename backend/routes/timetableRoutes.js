const express = require("express");
const Timetable = require("../models/Timetable");

const router = express.Router();

// Create a new timetable entry
router.post("/", async (req, res) => {
  try {
    const timetable = new Timetable({
      subject: req.body.subject,
      day: req.body.day,
      startTime: req.body.startTime,
      endTime: req.body.endTime,
      room: req.body.room,
      course: req.body.course,
      semester: req.body.semester,
    });

    const savedTimetable = await timetable.save();

    res.status(201).json(savedTimetable);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});
// Get all timetable entries
router.get("/", async (req, res) => {
  try {
    const timetableEntries = await Timetable.find()
      .populate("subject");

    res.status(200).json(timetableEntries);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;