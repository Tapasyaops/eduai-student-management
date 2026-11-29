
import { useEffect, useState } from "react";

type Day =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday";

type TimetableRecord = {
  _id: string;

  subject: {
    _id: string;
    name: string;
    code: string;
  };

  day: Day;
  startTime: string;
  endTime: string;
  room: string;
  course: string;
  semester: number;
};

const days: Day[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function Timetable() {
  const [day, setDay] = useState<Day>("Monday");

  const [entries, setEntries] = useState<TimetableRecord[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/timetable"
        );

        if (!response.ok) {
          throw new Error("Unable to load timetable.");
        }

        const data: TimetableRecord[] =
          await response.json();

        // Only use current Semester 3 timetable
        const currentSemester = data.filter(
          (entry) =>
            entry.semester === 3 &&
            entry.course === "B.Tech CSE"
        );

        setEntries(currentSemester);
      } catch (error) {
        console.error("Timetable fetch error:", error);

        setError(
          "Could not load timetable. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  const todaysClasses = entries
    .filter((entry) => entry.day === day)
    .sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );

  const formatTime = (time: string) => {
    const [hourString, minute] = time.split(":");

    let hour = Number(hourString);

    const period = hour >= 12 ? "PM" : "AM";

    hour = hour % 12 || 12;

    return `${hour}:${minute} ${period}`;
  };

  if (loading) {
    return (
      <section className="attendance-page">
        <p>Loading timetable...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="attendance-page">
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section className="attendance-page">
      <p className="attendance-eyebrow">
        YOUR WEEKLY PLAN ✦
      </p>

      <h1>My Timetable</h1>

      <p>
        Organise your classes and make every day count. 🤎
      </p>

      <div className="timetable-days">
        {days.map((item) => (
          <button
            type="button"
            key={item}
            className={
              day === item
                ? "day-button active-day"
                : "day-button"
            }
            onClick={() => setDay(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="attendance-subjects">
        <h2>{day}'s Classes</h2>

        {todaysClasses.map((item) => (
          <div
            className="timetable-class"
            key={item._id}
          >
            <div>
              <strong>{item.subject.name}</strong>

              <p>
                {item.subject.code} · 📍 {item.room}
              </p>
            </div>

            <span>
              {formatTime(item.startTime)}
              {" – "}
              {formatTime(item.endTime)}
            </span>
          </div>
        ))}

        {todaysClasses.length === 0 && (
          <p>No classes scheduled for {day}. ✨</p>
        )}
      </div>

      <p className="attendance-tip">
        ✦ Your timetable is loaded from your EduAI
        academic records.
      </p>
    </section>
  );
}