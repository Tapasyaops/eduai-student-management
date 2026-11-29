const mongoose = require("mongoose");
require("dotenv").config();

const Attendance = require("./models/Attendance");
const Student = require("./models/Student");
const Subject = require("./models/Subject");

async function seedAttendance() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    const student = await Student.findOne({
      email: "demo.student@example.com",
    });

    if (!student) {
      throw new Error("Demo Student not found.");
    }

    const subjects = await Subject.find({
      semester: 3,
    });

    if (subjects.length === 0) {
      throw new Error("No subjects found.");
    }

    // Number of PRESENT classes out of total classes
    const attendancePlan = {
      CSE201: { present: 24, total: 28 }, // 86%
      CSE202: { present: 22, total: 27 }, // 81%
      CSE203: { present: 26, total: 29 }, // 90%
      CSE204: { present: 20, total: 25 }, // 80%
      MAT201: { present: 17, total: 24 }, // 71%
      HUM201: { present: 18, total: 21 }, // 86%
    };

    // Remove old attendance for this demo student
    await Attendance.deleteMany({
      student: student._id,
    });

    let dateCounter = 0;

    for (const subject of subjects) {
      const plan = attendancePlan[subject.code];

      if (!plan) continue;

      for (let i = 0; i < plan.total; i++) {
        const date = new Date("2026-08-10");

        date.setDate(
          date.getDate() + dateCounter
        );

        const status =
          i < plan.present ? "Present" : "Absent";

        await Attendance.create({
          student: student._id,
          subject: subject._id,
          date,
          status,
        });

        dateCounter++;
      }

      console.log(
        `${subject.code}: ${plan.present}/${plan.total}`
      );
    }

    console.log("Attendance seeded successfully!");
  } catch (error) {
    console.error(
      "Attendance seed error:",
      error.message
    );
  } finally {
    await mongoose.connection.close();
  }
}

seedAttendance();