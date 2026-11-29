const mongoose = require("mongoose");
require("dotenv").config();

const Marks = require("./models/Marks");
const Student = require("./models/Student");
const Subject = require("./models/Subject");

async function seedMarks() {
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

    const marksPlan = {
      CSE201: { obtained: 38, total: 50 },
      CSE202: { obtained: 42, total: 50 },
      CSE203: { obtained: 44, total: 50 },
      CSE204: { obtained: 39, total: 50 },
      MAT201: { obtained: 41, total: 50 },
      HUM201: { obtained: 45, total: 50 },
    };

    // Remove old marks for Demo Student
    await Marks.deleteMany({
      student: student._id,
    });

    for (const subject of subjects) {
      const plan = marksPlan[subject.code];

      if (!plan) continue;

      await Marks.create({
        student: student._id,
        subject: subject._id,
        examType: "Mid Semester",
        marksObtained: plan.obtained,
        totalMarks: plan.total,
      });

      console.log(
        `${subject.code}: ${plan.obtained}/${plan.total}`
      );
    }

    console.log("Marks seeded successfully!");
  } catch (error) {
    console.error("Marks seed error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

seedMarks();