import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import koiAttendance from "../assets/pond/koi-attendance.png";
import koiMarks from "../assets/pond/koi-marks.png";
import koiTimetable from "../assets/pond/koi-timetable.png";
import koiSubjects from "../assets/pond/koi-subjects.png";
import koiGpa from "../assets/pond/koi-gpa.png";
import koiAI from "../assets/pond/koi-ai.png";
import lotusCluster from "../assets/pond/lotus-cluster.png";

import "./PondDashboard.css";

type Ripple = {
  id: number;
  x: number;
  y: number;
};

function PondDashboard() {
  const navigate = useNavigate();

  const [ripples, setRipples] = useState<Ripple[]>([]);

  const [mousePosition, setMousePosition] = useState({
    x: 50,
    y: 50,
  });

    const [attendancePercentage, setAttendancePercentage] = useState(0);
    const [marksPercentage, setMarksPercentage] = useState(0);
    const currentGPA = Number((marksPercentage / 10).toFixed(1));

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/attendance/summary/6b05998bae9092890ed3814a"
        );

        if (!response.ok) {
          throw new Error("Could not load attendance");
        }

        const data = await response.json();

        setAttendancePercentage(data.percentage);
      } catch (error) {
        console.error("Attendance fetch error:", error);
      }
    };

    fetchAttendance();
  }, []);

  useEffect(() => {
  const fetchMarks = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/marks/summary/6b05998bae9092890ed3814a"
      );

      if (!response.ok) {
        throw new Error("Could not load marks");
      }

      const data = await response.json();

      setMarksPercentage(data.percentage);
    } catch (error) {
      console.error("Marks fetch error:", error);
    }
  };

  fetchMarks();
}, []);

  const createRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    const pond = event.currentTarget.getBoundingClientRect();

    const newRipple: Ripple = {
      id: Date.now(),
      x: event.clientX - pond.left,
      y: event.clientY - pond.top,
    };

    setRipples((current) => [...current, newRipple]);

    setTimeout(() => {
      setRipples((current) =>
        current.filter((ripple) => ripple.id !== newRipple.id)
      );
    }, 1400);
  };

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const pond = event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX - pond.left) / pond.width) * 100;

    const y =
      ((event.clientY - pond.top) / pond.height) * 100;

    setMousePosition({ x, y });
  };

  return (<div
  className="pond-dashboard"
  onClick={createRipple}
  onMouseMove={handleMouseMove}
>
  <div
    className="cursor-water-light"
    style={{
      left: `${mousePosition.x}%`,
      top: `${mousePosition.y}%`,
    }}
  />
      {/* =========================
          LOTUS DECORATIONS
      ========================== */}

      <motion.img
        src={lotusCluster}
        alt=""
        className="lotus-cluster lotus-top-right"
        animate={{
          y: [0, 6, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={lotusCluster}
        alt=""
        className="lotus-cluster lotus-bottom-left"
        animate={{
          y: [0, -7, 0],
          rotate: [3, -2, 3],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={lotusCluster}
        alt=""
        className="lotus-cluster lotus-bottom-right"
        animate={{
          x: [0, 5, 0],
          y: [0, 4, 0],
          rotate: [-3, 1, -3],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =========================
          WATER LIGHTS
      ========================== */}

      <div className="water-glow water-glow-one" />
      <div className="water-glow water-glow-two" />
      <div className="water-glow water-glow-three" />

      {/* =========================
          INTRO
      ========================== */}

      <div className="pond-intro">
        <p>EDUAI ✦</p>

        <h1>
          Good evening,
          <br />
          Student ✦
        </h1>

        <span>Your AI-powered academic space</span>
      </div>

      {/* =========================
          ATTENDANCE
      ========================== */}

     {/* ATTENDANCE KOI */}
<motion.button
  type="button"
  className="koi koi-attendance"
  aria-label="Open Attendance"
  onClick={(event) => {
    event.stopPropagation();
    navigate("/attendance");
  }}
  animate={{
    x: [
      0, 60, 120, 165, 180, 150, 90,
      20, -50, -85, -70, -30, 0
    ],
    y: [
      0, -45, -65, -45, 0, 55, 95,
      115, 90, 45, 0, -30, 0
    ],
    rotate: [
      0, 10, 25, 45, 75, 110, 145,
      180, 210, 245, 285, 330, 360
    ],
  }}

transition={{
  duration: 30,
  repeat: Infinity,
  ease: "linear",
  delay: 0,
}}
  whileHover={{
    scale: 1.06,
  }}
  whileTap={{
    scale: 0.97,
  }}
>
  {/* Water ripple moving with the fish */}

<span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>

  {/* Actual fish */}
  <motion.img
    src={koiAttendance}
    alt=""
    className="koi-fish-image koi-attendance-image"
    animate={{
      rotate: [-2, 2, -2],
    }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  {/* Hover label */}
  <span className="koi-label">
    <strong>Attendance</strong>
    <small>{attendancePercentage}%</small>
  </span>
</motion.button>

      {/* =========================
          MARKS
      ========================== */}

      <motion.button
        type="button"
        className="koi koi-marks"
        aria-label="Open Marks and Results"
        onClick={(event) => {
          event.stopPropagation();
          navigate("/marks");
        }}
        animate={{
  x: [
    0,
    -70,
    -130,
    -165,
    -145,
    -80,
    20,
    120,
    190,
    220,
    190,
    120,
    40,
    0,
  ],

  y: [
    0,
    -55,
    -125,
    -205,
    -275,
    -320,
    -335,
    -310,
    -250,
    -170,
    -90,
    -25,
    10,
    0,
  ],

  rotate: [
    0,
    25,
    50,
    75,
    100,
    125,
    150,
    180,
    205,
    230,
    255,
    285,
    325,
    360,
  ],
}}

transition={{
  duration: 37,
  repeat: Infinity,
  ease: "linear",
  delay: 14,
}}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
      >
       <span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>

        <motion.img
          src={koiMarks}
          alt=""
          className="koi-fish-image koi-marks-image"
          animate={{
            rotate: [180, 176, 180, 184, 180],

            /* Marks asset has lots of empty space.
               Motion enlarges the visible fish. */
            scale: [1.55, 1.6, 1.55],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <span className="koi-label">
          <strong>Marks &amp; Results</strong>
          <small>{marksPercentage}%</small>
        </span>
      </motion.button>

      {/* =========================
          TIMETABLE
      ========================== */}

      {/* TIMETABLE KOI */}
<motion.button
  type="button"
  className="koi koi-timetable"
  aria-label="Open Timetable"
  onClick={(event) => {
    event.stopPropagation();
    navigate("/timetable");
  }}
 animate={{
  x: [
    0,
    80,
    150,
    190,
    170,
    100,
    0,
    -110,
    -220,
    -300,
    -330,
    -280,
    -180,
    -80,
    0,
  ],

  y: [
    0,
    25,
    75,
    140,
    205,
    250,
    275,
    260,
    215,
    145,
    70,
    5,
    -40,
    -35,
    0,
  ],

  rotate: [
    0,
    25,
    50,
    80,
    110,
    140,
    170,
    195,
    220,
    245,
    270,
    295,
    320,
    345,
    360,
  ],
}}

transition={{
  duration: 38,
  repeat: Infinity,
  ease: "linear",
  delay: 2,
}}
  whileHover={{
    scale: 1.06,
  }}
  whileTap={{
    scale: 0.97,
  }}
>
  <span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>
  

  {/* Timetable fish */}
  <motion.img
    src={koiTimetable}
    alt=""
    className="koi-fish-image koi-timetable-image"
    animate={{
      rotate: [-2, 2, -2],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  {/* Hover label */}
  <span className="koi-label">
    <strong>Timetable</strong>
    <small>View schedule</small>
  </span>
</motion.button>

      {/* =========================
          SUBJECTS
      ========================== */}

      <motion.button
        type="button"
        className="koi koi-subjects"
        aria-label="Open Subjects"
        onClick={(event) => {
          event.stopPropagation();
          navigate("/subjects");
        }}
      animate={{
  x: [
    0,
    65,
    115,
    135,
    110,
    55,
    0,
    -60,
    -105,
    -125,
    -95,
    -45,
    0,
  ],

  y: [
    0,
    20,
    60,
    110,
    155,
    180,
    190,
    170,
    130,
    75,
    25,
    -10,
    0,
  ],

  rotate: [
    0,
    30,
    60,
    90,
    120,
    150,
    180,
    210,
    240,
    270,
    300,
    330,
    360,
  ],
}}

transition={{
  duration: 30,
  repeat: Infinity,
  ease: "linear",
  delay: 5,
}}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
      >
       <span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>

        <motion.img
          src={koiSubjects}
          alt=""
          className="koi-fish-image koi-subjects-image"
          animate={{
            rotate: [8, 12, 8, 4, 8],
          }}
          transition={{
            duration: 3.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <span className="koi-label">
          <strong>Subjects</strong>
          <small>6 this semester</small>
        </span>
      </motion.button>

      {/* =========================
          GPA
      ========================== */}

      <motion.button
        type="button"
        className="koi koi-gpa"
        aria-label="Open GPA"
        onClick={(event) => {
          event.stopPropagation();
          navigate("/gpa");
        }}
      animate={{
  x: [
    0,
    -80,
    -150,
    -190,
    -170,
    -100,
    20,
    150,
    260,
    330,
    350,
    310,
    220,
    110,
    0,
  ],

  y: [
    0,
    -70,
    -150,
    -240,
    -320,
    -380,
    -410,
    -400,
    -350,
    -270,
    -180,
    -90,
    -25,
    15,
    0,
  ],

  rotate: [
    0,
    25,
    50,
    75,
    100,
    125,
    150,
    180,
    205,
    230,
    255,
    280,
    305,
    335,
    360,
  ],
}}

transition={{
  duration: 42,
  repeat: Infinity,
  ease: "linear",
  delay: 8,
}}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
      >
       <span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>

        <motion.img
          src={koiGpa}
          alt=""
          className="koi-fish-image koi-gpa-image"
          animate={{
            rotate: [178, 182, 178, 174, 178],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <span className="koi-label">
          <strong>GPA</strong>
          <small>{currentGPA} / 10</small>
        </span>
      </motion.button>

      {/* =========================
          AI ASSISTANT
      ========================== */}

      <motion.button
        type="button"
        className="koi koi-ai"
        aria-label="Open EduAI Assistant"
        onClick={(event) => {
          event.stopPropagation();
          navigate("/assistant");
        }}
        animate={{
  x: [
    0,
    90,
    160,
    190,
    175,
    120,
    30,
    -80,
    -170,
    -230,
    -240,
    -200,
    -120,
    -40,
    0,
  ],

  y: [
    0,
    60,
    140,
    230,
    310,
    365,
    390,
    370,
    315,
    235,
    145,
    65,
    10,
    -20,
    0,
  ],

  rotate: [
    0,
    25,
    50,
    75,
    100,
    125,
    150,
    180,
    205,
    230,
    255,
    280,
    305,
    335,
    360,
  ],
}}

transition={{
  duration: 40,
  repeat: Infinity,
  ease: "linear",
  delay: 11,
}}
        whileHover={{ scale: 1.09 }}
        whileTap={{ scale: 0.96 }}
      >
       <span className="koi-wake">
  <span className="wake-line wake-one" />
  <span className="wake-line wake-two" />
  <span className="wake-line wake-three" />
</span>

        <motion.img
          src={koiAI}
          alt=""
          className="koi-fish-image koi-ai-image"
          animate={{
            rotate: [-5, -1, -5, -9, -5],
            scale: [1, 1.025, 1],
          }}
         transition={{
  duration: 3,
  repeat: Infinity,
  ease: "easeInOut",
}}
        />

        <span className="koi-label koi-ai-label">
          <strong>✦ Ask EduAI</strong>
          <small>Your academic assistant</small>
        </span>
      </motion.button>

      {/* =========================
          CLICK RIPPLES
      ========================== */}

     <AnimatePresence>
  {ripples.map((ripple) => (
    <div
      key={ripple.id}
      className="click-ripple-group"
      style={{
        left: ripple.x,
        top: ripple.y,
      }}
    >
      {[0, 0.18, 0.36].map((delay, index) => (
        <motion.span
          key={index}
          className="pond-ripple"
          initial={{
            scale: 0.2,
            opacity: 0.7,
          }}
          animate={{
            scale: 4.5,
            opacity: 0,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 1.6,
            delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  ))}
</AnimatePresence>
    </div>
  );
}

export default PondDashboard;