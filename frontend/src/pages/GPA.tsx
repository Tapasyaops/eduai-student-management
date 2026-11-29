import { useEffect, useState } from "react";

type MarksSummary = {
  totalRecords: number;
  totalObtained: number;
  totalPossible: number;
  percentage: number;
};

const STUDENT_ID = "6b05998bae9092890ed3814a";

function GPA() {
  const [marksPercentage, setMarksPercentage] = useState(0);
  const [currentGPA, setCurrentGPA] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/marks/summary/${STUDENT_ID}`
        );

        if (!response.ok) {
          throw new Error("Unable to load performance.");
        }

        const data: MarksSummary = await response.json();

        setMarksPercentage(data.percentage);

        // Demo 10-point GPA conversion
        const calculatedGPA = Number(
          (data.percentage / 10).toFixed(1)
        );

        setCurrentGPA(calculatedGPA);
      } catch (error) {
        console.error("GPA fetch error:", error);

        setError(
          "Could not load performance data. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, []);

  const semesters = [
    {
      name: "Semester 1",
      gpa: 7.8,
      width: "78%",
    },
    {
      name: "Semester 2",
      gpa: 8.1,
      width: "81%",
    },
    {
      name: "Semester 3",
      gpa: currentGPA,
      width: `${currentGPA * 10}%`,
    },
  ];

  if (loading) {
    return (
      <div className="dashboard-page gpa-page">
        <p>Loading performance...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page gpa-page">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page gpa-page">
      {/* PAGE HEADING */}

      <div className="gpa-heading">
        <div>
          <p className="menu-label">
            ACADEMIC PERFORMANCE
          </p>

          <h1>GPA &amp; Performance</h1>

          <p className="gpa-subtitle">
            Track your academic performance and semester
            progress.
          </p>
        </div>

        <div className="gpa-status">
          <span>Current GPA</span>

          <strong>{currentGPA}</strong>

          <small>out of 10</small>
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="stats-grid gpa-stats">
        <div className="stat-card gpa-stat-card">
          <span>Current GPA</span>

          <h2>{currentGPA}</h2>

          <p>Out of 10</p>
        </div>

        <div className="stat-card gpa-stat-card">
          <span>Average Marks</span>

          <h2>{marksPercentage}%</h2>

          <p>Current semester</p>
        </div>

        <div className="stat-card gpa-stat-card">
          <span>Semester</span>

          <h2>3</h2>

          <p>Current semester</p>
        </div>
      </div>

      {/* PERFORMANCE AREA */}

      <div className="performance-grid">
        {/* SEMESTER TREND */}

        <div className="performance-card semester-performance">
          <div className="performance-card-heading">
            <div>
              <span className="performance-eyebrow">
                GPA TREND
              </span>

              <h2>Semester Performance</h2>
            </div>

            <span className="trend-badge">
              ↗ Improving
            </span>
          </div>

          <div className="semester-bars">
            {semesters.map((semester) => (
              <div
                className="semester-row"
                key={semester.name}
              >
                <div className="semester-info">
                  <span>{semester.name}</span>

                  <strong>{semester.gpa}</strong>
                </div>

                <div className="semester-track">
                  <div
                    className="semester-progress"
                    style={{
                      width: semester.width,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OVERALL PERFORMANCE */}

        <div className="performance-card overall-performance">
          <span className="performance-eyebrow">
            OVERALL
          </span>

          <h2>Performance</h2>

          <div className="performance-score">
            <strong>{marksPercentage}</strong>
            <span>%</span>
          </div>

          <div className="performance-meter">
            <div
              className="performance-meter-fill"
              style={{
                width: `${marksPercentage}%`,
              }}
            />
          </div>

          <strong className="performance-message">
            {marksPercentage >= 85
              ? "Excellent Performance ✦"
              : marksPercentage >= 75
                ? "Strong Performance ✦"
                : "Keep Improving ✦"}
          </strong>

          <p>
            Your current performance is calculated from your
            EduAI academic records.
          </p>
        </div>
      </div>
    </div>
  );
}

export default GPA;