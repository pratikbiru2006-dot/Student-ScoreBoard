import { useState, useEffect } from "react";

const initialStudents = [
  { id: 1, name: "Aman", score: 78 },
  { id: 2, name: "Riya", score: 45 },
  { id: 3, name: "Karan", score: 90 },
  { id: 4, name: "Neha", score: 68 },
];

const getStatus = (score) => (score >= 50 ? "PASS" : "FAIL");

const glitch = `
@keyframes glitch {
  0%   { text-shadow: 2px 0 #00ffe7, -2px 0 #ff00c8; }
  20%  { text-shadow: -2px 0 #00ffe7,  2px 0 #ff00c8; }
  40%  { text-shadow: 2px 2px #00ffe7, -2px -2px #ff00c8; }
  60%  { text-shadow: -2px 2px #00ffe7,  2px -2px #ff00c8; }
  80%  { text-shadow: 2px 0 #00ffe7, -2px 0 #ff00c8; }
  100% { text-shadow: 2px 0 #00ffe7, -2px 0 #ff00c8; }
}
@keyframes scanline {
  0%   { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
@keyframes pulse-border {
  0%, 100% { box-shadow: 0 0 0px #00ffe755; }
  50% { box-shadow: 0 0 12px #00ffe799; }
}
`;

export default function StudentScoreboard() {
  const [students, setStudents] = useState(initialStudents);
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [editValues, setEditValues] = useState({});
  const [flash, setFlash] = useState(null);

  const avgScore =
    students.length > 0
      ? Math.round(students.reduce((a, b) => a + b.score, 0) / students.length)
      : 0;
  const passed = students.filter((s) => getStatus(s.score) === "PASS").length;

  const handleAdd = () => {
    const trimmed = name.trim();
    const num = parseInt(score);
    if (!trimmed || isNaN(num) || num < 0 || num > 100) return;
    const newStudent = { id: Date.now(), name: trimmed, score: num };
    setStudents((prev) => [...prev, newStudent]);
    setFlash(newStudent.id);
    setTimeout(() => setFlash(null), 800);
    setName("");
    setScore("");
  };

  const handleSave = (id) => {
    const val = parseInt(editValues[id]);
    if (isNaN(val) || val < 0 || val > 100) return;
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: val } : s))
    );
    setEditValues((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <>
      <style>{glitch}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "#080e12",
          fontFamily: "'Share Tech Mono', 'Courier New', monospace",
          color: "#c8e8e0",
          padding: "0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Scanline overlay */}
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "60px",
            background:
              "linear-gradient(transparent, rgba(0,255,200,0.04), transparent)",
            animation: "scanline 6s linear infinite",
            pointerEvents: "none",
            zIndex: 99,
          }}
        />

        {/* CRT grid bg */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,255,180,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,180,0.025) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 720,
            margin: "0 auto",
            padding: "32px 24px 48px",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                color: "#00ffe799",
                marginBottom: 4,
                textTransform: "uppercase",
              }}
            >
              ◈ ACADEMIC TERMINAL v2.0
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: "clamp(28px, 6vw, 42px)",
                fontWeight: 900,
                letterSpacing: 2,
                lineHeight: 1.1,
                animation: "glitch 4s infinite",
                fontFamily: "'Share Tech Mono', monospace",
              }}
            >
              <span style={{ color: "#e8f4f0" }}>STUDENT </span>
              <span style={{ color: "#00ffe7" }}>SCOREBOARD</span>
            </h1>
          </div>

          {/* Register panel */}
          <Section label="REGISTER STUDENT" badge="NEW ENTRY">
            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                placeholder="Student name"
                style={inputStyle}
              />
              <input
                value={score}
                onChange={(e) => setScore(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                placeholder="Score (0-100)"
                type="number"
                min={0}
                max={100}
                style={{ ...inputStyle, width: 140 }}
              />
              <button
                onClick={handleAdd}
                style={{
                  background: "transparent",
                  border: "1px solid #00ffe7",
                  color: "#00ffe7",
                  padding: "9px 20px",
                  cursor: "pointer",
                  fontSize: 12,
                  letterSpacing: 2,
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  transition: "all 0.2s",
                  animation: "pulse-border 2s infinite",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#00ffe722";
                  e.target.style.boxShadow = "0 0 18px #00ffe766";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.boxShadow = "";
                }}
              >
                + ADD
              </button>
            </div>
          </Section>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 2,
              marginBottom: 2,
            }}
          >
            <StatBox label="TOTAL" value={students.length} />
            <StatBox label="PASSED" value={passed} />
            <StatBox label="AVG SCORE" value={avgScore} accent />
          </div>

          {/* Records table */}
          <Section
            label="STUDENT RECORDS"
            badge={`${students.length} ENTRIES`}
            style={{ marginTop: 2 }}
          >
            {/* Table header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 80px 90px 160px",
                padding: "6px 4px",
                borderBottom: "1px solid #00ffe722",
                marginBottom: 4,
              }}
            >
              {["NAME", "SCORE", "STATUS", "UPDATE"].map((h) => (
                <span
                  key={h}
                  style={{
                    fontSize: 9,
                    letterSpacing: 3,
                    color: "#00ffe766",
                    textTransform: "uppercase",
                  }}
                >
                  {h}
                </span>
              ))}
            </div>

            {students.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "#00ffe744",
                  padding: "24px 0",
                  fontSize: 12,
                  letterSpacing: 2,
                }}
              >
                NO RECORDS FOUND
                <span
                  style={{ animation: "blink 1s infinite", marginLeft: 4 }}
                >
                  _
                </span>
              </div>
            )}

            {students.map((s, i) => {
              const status = getStatus(s.score);
              const isFlash = flash === s.id;
              const editVal =
                editValues[s.id] !== undefined
                  ? editValues[s.id]
                  : String(s.score);
              return (
                <div
                  key={s.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 90px 160px",
                    padding: "10px 4px",
                    borderBottom: "1px solid #ffffff08",
                    alignItems: "center",
                    animation: isFlash
                      ? "none"
                      : `fadeIn 0.3s ease ${i * 0.05}s both`,
                    background: isFlash ? "#00ffe711" : "transparent",
                    transition: "background 0.3s",
                  }}
                >
                  <span style={{ fontSize: 13, color: "#d4ede8" }}>
                    {s.name}
                  </span>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#00ffe7",
                      textShadow: "0 0 10px #00ffe788",
                    }}
                  >
                    {s.score}
                  </span>
                  <span>
                    <span
                      style={{
                        background:
                          status === "PASS" ? "#00ffe71a" : "#ff003c1a",
                        border: `1px solid ${
                          status === "PASS" ? "#00ffe766" : "#ff003c66"
                        }`,
                        color: status === "PASS" ? "#00ffe7" : "#ff4466",
                        fontSize: 9,
                        letterSpacing: 2,
                        padding: "3px 8px",
                        textTransform: "uppercase",
                      }}
                    >
                      ● {status}
                    </span>
                  </span>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      value={editVal}
                      onChange={(e) =>
                        setEditValues((prev) => ({
                          ...prev,
                          [s.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => e.key === "Enter" && handleSave(s.id)}
                      type="number"
                      min={0}
                      max={100}
                      style={{
                        ...inputStyle,
                        width: 50,
                        padding: "4px 6px",
                        fontSize: 12,
                      }}
                    />
                    <button
                      onClick={() => handleSave(s.id)}
                      style={smallBtnStyle("#00ffe7")}
                      onMouseEnter={(e) =>
                        (e.target.style.background = "#00ffe722")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.background = "transparent")
                      }
                    >
                      SAVE
                    </button>
                    <button
                      onClick={() => handleDelete(s.id)}
                      style={smallBtnStyle("#ff4466")}
                      onMouseEnter={(e) =>
                        (e.target.style.background = "#ff446622")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.background = "transparent")
                      }
                    >
                      DEL
                    </button>
                  </div>
                </div>
              );
            })}
          </Section>

          {/* Footer */}
          <div
            style={{
              textAlign: "center",
              marginTop: 32,
              fontSize: 9,
              letterSpacing: 3,
              color: "#00ffe733",
              textTransform: "uppercase",
            }}
          >
            ACADEMIC TERMINAL — SECURE SESSION
          </div>
        </div>
      </div>
    </>
  );
}

function Section({ label, badge, children }) {
  return (
    <div
      style={{
        border: "1px solid #00ffe722",
        marginBottom: 2,
        background: "#0a1318",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "6px 12px",
          borderBottom: "1px solid #00ffe71a",
          background: "#0c191f",
        }}
      >
        <span
          style={{
            fontSize: 9,
            letterSpacing: 3,
            color: "#00ffe799",
            textTransform: "uppercase",
          }}
        >
          ◈ {label}
        </span>
        {badge && (
          <span
            style={{
              fontSize: 9,
              letterSpacing: 2,
              color: "#00ffe755",
              textTransform: "uppercase",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div style={{ padding: "14px 12px" }}>{children}</div>
    </div>
  );
}

function StatBox({ label, value, accent }) {
  return (
    <div
      style={{
        background: "#0a1318",
        border: "1px solid #00ffe71a",
        padding: "14px 18px",
        marginBottom: 2,
      }}
    >
      <div
        style={{
          fontSize: 9,
          letterSpacing: 3,
          color: "#00ffe766",
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 900,
          color: accent ? "#00ffe7" : "#d4ede8",
          textShadow: accent ? "0 0 18px #00ffe766" : "none",
          lineHeight: 1,
        }}
      >
        {value}
      </div>
    </div>
  );
}

const inputStyle = {
  background: "#060d11",
  border: "1px solid #00ffe733",
  color: "#c8e8e0",
  padding: "9px 12px",
  fontSize: 12,
  fontFamily: "'Share Tech Mono', monospace",
  outline: "none",
  flex: 1,
  minWidth: 120,
};

const smallBtnStyle = (color) => ({
  background: "transparent",
  border: `1px solid ${color}55`,
  color: color,
  padding: "4px 8px",
  cursor: "pointer",
  fontSize: 9,
  letterSpacing: 2,
  fontFamily: "'Share Tech Mono', monospace",
  textTransform: "uppercase",
  transition: "background 0.2s",
});