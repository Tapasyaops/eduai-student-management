const mongoose = require("mongoose");
require("dotenv").config();

const Subject = require("./models/Subject");

const subjects = [
  {
    name: "Data Structures and Algorithms",
    code: "CSE201",
    course: "B.Tech CSE",
    semester: 3,
    credits: 4,
  },
  {
    name: "Computer Networks",
    code: "CSE202",
    course: "B.Tech CSE",
    semester: 3,
    credits: 4,
  },
  {
    name: "Operating Systems",
    code: "CSE203",
    course: "B.Tech CSE",
    semester: 3,
    credits: 4,
  },
  {
    name: "Computer Organization",
    code: "CSE204",
    course: "B.Tech CSE",
    semester: 3,
    credits: 4,
  },
  {
    name: "Mathematics",
    code: "MAT201",
    course: "B.Tech CSE",
    semester: 3,
    credits: 3,
  },
  {
    name: "Professional Communication",
    code: "HUM201",
    course: "B.Tech CSE",
    semester: 3,
    credits: 2,
  },
];

async function seedSubjects() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    for (const subject of subjects) {
      await Subject.findOneAndUpdate(
        { code: subject.code },
        subject,
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );

      console.log(`Added/updated: ${subject.code}`);
    }

    console.log("All subjects seeded successfully!");
  } catch (error) {
    console.error("Subject seed error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

seedSubjects();