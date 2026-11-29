import { useEffect, useState } from "react";

type Subject = {
  _id: string;
  name: string;
  code: string;
  course: string;
  semester: number;
  credits: number;
};

function Subjects() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/subjects"
        );

        if (!response.ok) {
          throw new Error("Unable to load subjects.");
        }

        const data: Subject[] = await response.json();

        // Only show Semester 3 subjects
        const currentSemesterSubjects = data.filter(
          (subject) => subject.semester === 3
        );

        setSubjects(currentSemesterSubjects);
      } catch (error) {
        console.error("Subjects fetch error:", error);

        setError(
          "Could not load subjects. Please make sure the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-page">
        <p>Loading subjects...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="subjects-heading">
        <div>
          <p className="menu-label">ACADEMICS</p>

          <h1>My Subjects</h1>

          <p className="subjects-subtitle">
            Your courses for the current semester.
          </p>
        </div>

        <div className="subjects-count">
          <strong>{subjects.length}</strong>
          <span>Subjects</span>
        </div>
      </div>

      <div className="stats-grid">
        {subjects.map((subject) => (
          <div
            className="stat-card subject-card"
            key={subject._id}
          >
            <span>{subject.code}</span>

            <h2 style={{ fontSize: "20px" }}>
              {subject.name}
            </h2>

            <p>{subject.credits} Credits</p>
          </div>
        ))}
      </div>

      {subjects.length === 0 && (
        <p>No subjects found for the current semester.</p>
      )}
    </div>
  );
}

export default Subjects;