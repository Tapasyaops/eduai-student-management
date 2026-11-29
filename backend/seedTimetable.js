const mongoose = require("mongoose");
require("dotenv").config();

const Timetable = require("./models/Timetable");
const Subject = require("./models/Subject");

async function seedTimetable() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    const subjects = await Subject.find({
      semester: 3,
    });

    const subjectMap = {};

    subjects.forEach((subject) => {
      subjectMap[subject.code] = subject;
    });

    const timetablePlan = [
      // MONDAY
      {
        code: "CSE201",
        day: "Monday",
        startTime: "09:00",
        endTime: "10:00",
        room: "Room 201",
      },
      {
        code: "CSE202",
        day: "Monday",
        startTime: "11:00",
        endTime: "12:00",
        room: "Room 204",
      },
      {
        code: "MAT201",
        day: "Monday",
        startTime: "14:00",
        endTime: "15:00",
        room: "Room 105",
      },

      // TUESDAY
      {
        code: "CSE203",
        day: "Tuesday",
        startTime: "09:00",
        endTime: "10:00",
        room: "Room 203",
      },
      {
        code: "CSE204",
        day: "Tuesday",
        startTime: "11:00",
        endTime: "12:00",
        room: "Lab 2",
      },
      {
        code: "HUM201",
        day: "Tuesday",
        startTime: "14:00",
        endTime: "15:00",
        room: "Room 110",
      },

      // WEDNESDAY
      {
        code: "CSE201",
        day: "Wednesday",
        startTime: "10:00",
        endTime: "11:00",
        room: "Lab 1",
      },
      {
        code: "CSE203",
        day: "Wednesday",
        startTime: "12:00",
        endTime: "13:00",
        room: "Room 203",
      },
      {
        code: "MAT201",
        day: "Wednesday",
        startTime: "15:00",
        endTime: "16:00",
        room: "Room 105",
      },

      // THURSDAY
      {
        code: "CSE202",
        day: "Thursday",
        startTime: "09:00",
        endTime: "10:00",
        room: "Lab 3",
      },
      {
        code: "CSE204",
        day: "Thursday",
        startTime: "11:00",
        endTime: "12:00",
        room: "Room 204",
      },
      {
        code: "HUM201",
        day: "Thursday",
        startTime: "14:00",
        endTime: "15:00",
        room: "Room 110",
      },

      // FRIDAY
      {
        code: "CSE201",
        day: "Friday",
        startTime: "09:00",
        endTime: "10:00",
        room: "Room 201",
      },
      {
        code: "CSE203",
        day: "Friday",
        startTime: "11:00",
        endTime: "12:00",
        room: "Room 203",
      },
      {
        code: "CSE202",
        day: "Friday",
        startTime: "13:00",
        endTime: "14:00",
        room: "Room 204",
      },
    ];

    // Remove existing Semester 3 timetable
    await Timetable.deleteMany({
      course: "B.Tech CSE",
      semester: 3,
    });

    for (const entry of timetablePlan) {
      const subject = subjectMap[entry.code];

      if (!subject) {
        console.log(`Subject not found: ${entry.code}`);
        continue;
      }

      await Timetable.create({
        subject: subject._id,
        day: entry.day,
        startTime: entry.startTime,
        endTime: entry.endTime,
        room: entry.room,
        course: "B.Tech CSE",
        semester: 3,
      });

      console.log(
        `${entry.day}: ${entry.code} ${entry.startTime}-${entry.endTime}`
      );
    }

    console.log("Timetable seeded successfully!");
  } catch (error) {
    console.error(
      "Timetable seed error:",
      error.message
    );
  } finally {
    await mongoose.connection.close();
  }
}

seedTimetable();