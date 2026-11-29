const express = require("express");
const Attendance = require("../models/Attendance");

const router = express.Router();

/* ========================================
   CREATE ATTENDANCE RECORD
   ======================================== */

router.post("/", async (req, res) => {
  try {
    const attendance = new Attendance({
      student: req.body.student,
      subject: req.body.subject,
      date: req.body.date,
      status: req.body.status,
    });

    const savedAttendance = await attendance.save();

    res.status(201).json(savedAttendance);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

/* ========================================
   GET ALL ATTENDANCE RECORDS
   ======================================== */

router.get("/", async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find()
      .populate("student")
      .populate("subject");

    res.status(200).json(attendanceRecords);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* ========================================
   GET ATTENDANCE SUMMARY FOR ONE STUDENT
   ======================================== */

router.get("/summary/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    const records = await Attendance.find({
      student: studentId,
    }).populate("subject");

    const totalClasses = records.length;

    const presentClasses = records.filter(
      (record) => record.status === "Present"
    ).length;

    const absentClasses = records.filter(
      (record) => record.status === "Absent"
    ).length;

    const percentage =
      totalClasses === 0
        ? 0
        : Number(
            ((presentClasses / totalClasses) * 100).toFixed(1)
          );

    res.status(200).json({
      totalClasses,
      presentClasses,
      absentClasses,
      percentage,
      records,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;