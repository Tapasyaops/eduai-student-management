import "./Marks.css";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type MarksRecord = {
  _id: string;
  examType: string;
  marksObtained: number;
  totalMarks: number;
  subject: {
    _id: string;
    name: string;
    code: string;
  };
};

type MarksSummary = {
  totalRecords: number;
  totalObtained: number;
  totalPossible: number;
  percentage: number;
  records: MarksRecord[];
};

type SubjectResult = {
  name: string;
  code: string;
  obtained: number;
  total: number;
  score: number;
  examType: string;
};

const STUDENT_ID = "6b05998bae9092890ed3814a";

function Marks() {
  const [term, setTerm] = useState("Current Semester");

  const [summary, setSummary] =
    useState<MarksSummary | null>(null);

  const [subjects, setSubjects] =
    useState<SubjectResult[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/marks/summary/${STUDENT_ID}`
        );

        if (!response.ok) {
          throw new Error("Unable to load marks.");
        }

        const data: MarksSummary = await response.json();

        setSummary(data);

        const formattedSubjects: SubjectResult[] =
          data.records.map((record) => ({
            name: record.subject.name,
            code: record.subject.code,

            obtained: record.marksObtained,
            total: record.totalMarks,

            score: Math.round(
              (record.marksObtained / record.totalMarks) * 100
            ),

            examType: record.examType,
          }));

        setSubjects(formattedSubjects);
      } catch (error) {
        console.error("Marks fetch error:", error);

        setError(
          "Could not load marks data. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMarks();
  }, []);

  const highestSubject =
    subjects.length > 0
      ? subjects.reduce((highest, subject) =>
          subject.score > highest.score
            ? subject
            : highest
        )
      : null;

  if (loading) {
    return (
      <section className="attendance-page">
        <p>Loading marks...</p>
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
      <header className="attendance-header">
        <p className="attendance-eyebrow">
          YOUR ACADEMIC JOURNEY ✦
        </p>

        <h1>Marks &amp; Results</h1>

        <p className="attendance-subtitle">
          Every little step counts. Look how far you've come! 🤎
        </p>
      </header>

      <div className="attendance-summary">
        <div className="attendance-summary-card">
          <p>Average score</p>

          <h2>{summary?.percentage ?? 0}%</h2>

          <span>Across all listed subjects</span>
        </div>

        <div className="attendance-summary-card">
          <p>Highest score</p>

          <h2>
            {highestSubject
              ? `${highestSubject.score}%`
              : "0%"}
          </h2>

          <span>
            {highestSubject
              ? `${highestSubject.name} 🌱`
              : "No results yet"}
          </span>
        </div>

        <div className="attendance-summary-card">
          <p>Subjects graded</p>

          <h2>{summary?.totalRecords ?? 0}</h2>

          <span>Keep growing ✨</span>
        </div>
      </div>

      <div className="attendance-list-header">
        <div>
          <h2>Performance overview</h2>
          <p>Your scores at a glance</p>
        </div>

        <select
          value={term}
          onChange={(event) =>
            setTerm(event.target.value)
          }
        >
          <option>Current Semester</option>
          <option>Previous Semester</option>
        </select>
      </div>

      <div className="attendance-list-card">
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={subjects}
              margin={{
                top: 15,
                right: 10,
                left: -15,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5D6C3"
              />

              <XAxis
                dataKey="code"
                tick={{
                  fill: "#795640",
                  fontSize: 11,
                }}
                interval={0}
                height={45}
              />

              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#795640" }}
              />

              <Tooltip />

              <Bar
                dataKey="score"
                name="Score %"
                fill="#8FB5E8"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="attendance-list-header">
        <div>
          <h2>Subject-wise results</h2>
          <p>Review your marks for each subject</p>
        </div>
      </div>

      <div className="attendance-subject-list">
        {subjects.map((subject) => (
          <div
            className="attendance-list-card"
            key={subject.code}
          >
            <div className="attendance-subject-top">
              <div>
                <h3>{subject.name}</h3>
                <small>
                  {subject.code} · {subject.examType}
                </small>
              </div>

              <strong>
                {subject.obtained}/{subject.total}
              </strong>
            </div>

            <div className="attendance-progress-track">
              <div
                className="attendance-progress-fill"
                style={{
                  width: `${subject.score}%`,
                }}
              />
            </div>

            <p className="attendance-subtitle">
              {subject.score >= 90
                ? "Excellent work! 🌱"
                : subject.score >= 75
                  ? "Good progress — keep going ✨"
                  : "A little more practice will help 🤎"}
            </p>
          </div>
        ))}
      </div>

      <p className="attendance-tip">
        ✦ Results are loaded from your EduAI student records.
      </p>
    </section>
  );
}

export default Marks;