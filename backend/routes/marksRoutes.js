const express = require("express");
const Marks = require("../models/Marks");

const router = express.Router();

/* ========================================
   CREATE MARKS RECORD
   ======================================== */

router.post("/", async (req, res) => {
  try {
    const marks = new Marks({
      student: req.body.student,
      subject: req.body.subject,
      examType: req.body.examType,
      marksObtained: req.body.marksObtained,
      totalMarks: req.body.totalMarks,
    });

    const savedMarks = await marks.save();

    res.status(201).json(savedMarks);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

/* ========================================
   GET ALL MARKS RECORDS
   ======================================== */

router.get("/", async (req, res) => {
  try {
    const marksRecords = await Marks.find()
      .populate("student")
      .populate("subject");

    res.status(200).json(marksRecords);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* ========================================
   GET MARKS SUMMARY FOR ONE STUDENT
   ======================================== */

router.get("/summary/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    const records = await Marks.find({
      student: studentId,
    }).populate("subject");

    const totalObtained = records.reduce(
      (sum, record) => sum + record.marksObtained,
      0
    );

    const totalPossible = records.reduce(
      (sum, record) => sum + record.totalMarks,
      0
    );

    const percentage =
      totalPossible === 0
        ? 0
        : Number(
            ((totalObtained / totalPossible) * 100).toFixed(1)
          );

    res.status(200).json({
      totalRecords: records.length,
      totalObtained,
      totalPossible,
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