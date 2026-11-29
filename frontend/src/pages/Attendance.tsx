import { useEffect, useState } from "react";
import "./Attendance.css";

type AttendanceRecord = {
  _id: string;
  date: string;
  status: "Present" | "Absent";
  subject: {
    _id: string;
    name: string;
    code: string;
  };
};

type AttendanceSummary = {
  totalClasses: number;
  presentClasses: number;
  absentClasses: number;
  percentage: number;
  records: AttendanceRecord[];
};

type SubjectAttendance = {
  name: string;
  code: string;
  attended: number;
  total: number;
};

const STUDENT_ID = "6b05998bae9092890ed3814a";

export default function Attendance() {
  const [filter, setFilter] = useState("All subjects");

  const [summary, setSummary] =
    useState<AttendanceSummary | null>(null);

  const [subjects, setSubjects] =
    useState<SubjectAttendance[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/attendance/summary/${STUDENT_ID}`
        );

        if (!response.ok) {
          throw new Error("Unable to load attendance.");
        }

        const data: AttendanceSummary =
          await response.json();

        setSummary(data);

        /*
          Convert individual MongoDB attendance records
          into subject-wise totals for the existing UI.
        */

        const subjectMap: Record<
          string,
          SubjectAttendance
        > = {};

        data.records.forEach((record) => {
          if (!record.subject) return;

          const code = record.subject.code;

          if (!subjectMap[code]) {
            subjectMap[code] = {
              name: record.subject.name,
              code,
              attended: 0,
              total: 0,
            };
          }

          subjectMap[code].total += 1;

          if (record.status === "Present") {
            subjectMap[code].attended += 1;
          }
        });

        setSubjects(Object.values(subjectMap));
      } catch (error) {
        console.error(error);

        setError(
          "Could not load attendance data. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, []);

  const filteredSubjects =
    filter === "All subjects"
      ? subjects
      : subjects.filter((subject) => {
          const percentage =
            subject.total === 0
              ? 0
              : (subject.attended / subject.total) * 100;

          if (filter === "Below 75%") {
            return percentage < 75;
          }

          return percentage >= 75;
        });

  const lowSubjects = subjects.filter((subject) => {
    if (subject.total === 0) return false;

    return (
      (subject.attended / subject.total) * 100 < 75
    );
  }).length;

  if (loading) {
    return (
      <div className="attendance-page">
        <p>Loading attendance...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="attendance-page">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="attendance-page">
      <div className="attendance-heading">
        <div>
          <span className="attendance-eyebrow">
            ACADEMIC OVERVIEW
          </span>

          <h1>My Attendance</h1>

          <p>
            Keep track of your classes and stay on top of
            your goals.
          </p>
        </div>

        <span className="semester-tag">
          📅 Current Semester
        </span>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat blue-stat">
          <span>📈</span>

          <p>Overall Attendance</p>

          <h2>{summary?.percentage ?? 0}%</h2>

          <small>
            {summary?.presentClasses ?? 0} of{" "}
            {summary?.totalClasses ?? 0} classes attended
          </small>
        </div>

        <div className="attendance-stat green-stat">
          <span>✓</span>

          <p>Classes Attended</p>

          <h2>{summary?.presentClasses ?? 0}</h2>

          <small>Across all listed subjects</small>
        </div>

        <div className="attendance-stat pink-stat">
          <span>⚠</span>

          <p>Low Attendance</p>

          <h2>{lowSubjects}</h2>

          <small>Subjects below 75%</small>
        </div>
      </div>

      <div className="attendance-subjects">
        <div className="subjects-heading">
          <div>
            <h2>Subject Breakdown</h2>

            <p>Your attendance, subject by subject</p>
          </div>

          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value)
            }
          >
            <option>All subjects</option>
            <option>Below 75%</option>
            <option>75% and above</option>
          </select>
        </div>

        <div className="subject-grid">
          {filteredSubjects.map((subject) => {
            const percentage =
              subject.total === 0
                ? 0
                : Math.round(
                    (subject.attended / subject.total) * 100
                  );

            const safe = percentage >= 75;

            return (
              <div
                className="subject-card"
                key={subject.code}
              >
                <div className="subject-top">
                  <div>
                    <h3>{subject.name}</h3>
                    <small>{subject.code}</small>
                  </div>

                  <strong
                    className={
                      safe ? "safe-text" : "low-text"
                    }
                  >
                    {percentage}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${
                      safe ? "safe-fill" : "low-fill"
                    }`}
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>

                <div className="subject-bottom">
                  <span>
                    {subject.attended} attended ·{" "}
                    {subject.total - subject.attended} missed
                  </span>

                  <span
                    className={
                      safe ? "safe-text" : "low-text"
                    }
                  >
                    {safe
                      ? "On track"
                      : "Needs attention"}
                  </span>
                </div>
              </div>
            );
          })}

          {filteredSubjects.length === 0 && (
            <p>No subjects match this filter.</p>
          )}
        </div>
      </div>
    </div>
  );
}