"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const cardBase: React.CSSProperties = {
    background: "rgba(255,255,255,0.02)",
    border: "0.5px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
    padding: "28px",
    transition: "border-color 0.2s, background 0.2s, transform 0.2s",
    position: "relative",
    overflow: "hidden",
  };

  function hoverOn(e: React.MouseEvent<HTMLDivElement>) {
    const el = e.currentTarget as HTMLDivElement;
    el.style.background = "rgba(127,119,221,0.06)";
    el.style.borderColor = "rgba(127,119,221,0.35)";
    el.style.transform = "translateY(-4px)";
  }
  function hoverOff(e: React.MouseEvent<HTMLDivElement>) {
    const el = e.currentTarget as HTMLDivElement;
    el.style.background = "rgba(255,255,255,0.02)";
    el.style.borderColor = "rgba(255,255,255,0.08)";
    el.style.transform = "translateY(0)";
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        width: "100%",
        background: "#0a0a0f",
        padding: "100px 80px",
        boxSizing: "border-box",
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "60px" }}>
        <p style={{
          fontSize: "12px",
          letterSpacing: "0.2em",
          color: "rgba(255,255,255,0.35)",
          margin: "0 0 12px",
          fontFamily: "monospace",
          textTransform: "uppercase",
        }}>
          Get to know me
        </p>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 500,
          color: "#ffffff",
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}>
          About
        </h2>
      </div>

      {/* Bento grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "auto",
          gap: "16px",
          maxWidth: "1100px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >

        {/* 1. Bio — spans 2 cols */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            // who I am
          </p>
          <p style={{
            fontSize: "15px",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.8,
            margin: 0,
          }}>
            I'm a Master's student in Computer Science at{" "}
            <span style={{ color: "#7f77dd", fontWeight: 500 }}>SUNY Binghamton</span>{" "}
            (graduating May 2026), passionate about building intelligent systems
            that sit at the intersection of full-stack engineering and ML/NLP.
            I love turning research ideas into real products.
          </p>
        </div>

        {/* 2. Currently */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            // currently
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { dot: true, text: "Interning @ Global Health Impact & MarketEQ" },
              { dot: true, text: "Building my RAG vs Fine-Tuning capstone" },
              { dot: false, text: "Teaching C++ at Girls Who Code" },
              { dot: false, text: "Actively looking for new grad SWE roles" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: item.dot ? "#7f77dd" : "rgba(255,255,255,0.2)",
                  flexShrink: 0,
                  position: "relative",
                }}>
                  {item.dot && (
                    <div style={{
                      position: "absolute",
                      inset: "-3px",
                      borderRadius: "50%",
                      border: "1px solid rgba(127,119,221,0.4)",
                      animation: "pulse 2s ease-out infinite",
                    }} />
                  )}
                </div>
                <span style={{
                  fontSize: "13px",
                  color: item.dot ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
                  lineHeight: 1.5,
                }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Education */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 16px",
          }}>
            // education
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              {
                degree: "M.S. Computer Science",
                school: "SUNY Binghamton",
                year: "2024 – 2026",
                gpa: "GPA 3.5",
              },
            ].map((edu, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 500, color: "#fff", margin: "0 0 2px" }}>
                      {edu.degree}
                    </p>
                    <p style={{ fontSize: "13px", color: "#7f77dd", margin: 0 }}>
                      {edu.school}
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", fontFamily: "monospace", margin: "0 0 2px" }}>
                      {edu.year}
                    </p>
                    {edu.gpa && (
                      <p style={{ fontSize: "11px", color: "rgba(127,119,221,0.7)", fontFamily: "monospace", margin: 0 }}>
                        {edu.gpa}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Publication */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            // publication
          </p>
          <div style={{
            background: "rgba(127,119,221,0.06)",
            border: "0.5px solid rgba(127,119,221,0.2)",
            borderRadius: "10px",
            padding: "16px",
          }}>
            <p style={{ fontSize: "13px", fontWeight: 500, color: "rgba(255,255,255,0.85)", margin: "0 0 8px", lineHeight: 1.5 }}>
              Hypothesis Problem Solving Using Natural Language Processing
            </p>        
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", margin: 0, lineHeight: 1.6 }}>
              Published in: 2023 International Conference on Computing, Communication, and Intelligent Systems (ICCCIS)
            </p>
          </div>
        </div>

        {/* 5. Quick stats — 4 small cards in one row */}
        {[
          { value: "2", label: "internships" },
          { value: "3.5", label: "GPA" },
          { value: "5+", label: "projects shipped" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{ ...cardBase, textAlign: "center" }}
            onMouseEnter={hoverOn}
            onMouseLeave={hoverOff}
          >
            <p style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#7f77dd",
              margin: "0 0 4px",
              letterSpacing: "-0.02em",
            }}>
              {stat.value}
            </p>
            <p style={{
              fontSize: "12px",
              color: "rgba(255,255,255,0.35)",
              margin: 0,
              fontFamily: "monospace",
            }}>
              {stat.label}
            </p>
          </div>
        ))}

        {/* 6. Beyond code */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            // beyond code
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {[
              "Anime", "Trekking", "Indian cooking", "Event organizing", "Badminton",
            ].map((item) => (
              <span key={item} style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.5)",
                background: "rgba(255,255,255,0.04)",
                border: "0.5px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "5px 14px",
                fontFamily: "monospace",
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 7. Location */}
        <div
          style={{ ...cardBase, gridColumn: "span 2" }}
          onMouseEnter={hoverOn}
          onMouseLeave={hoverOff}
        >
          <p style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "rgba(127,119,221,0.8)",
            fontFamily: "monospace",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            // location & availability
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "18px" }}>📍</span>
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>
                New York
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: "#4ade80", flexShrink: 0, position: "relative",
              }}>
                <div style={{
                  position: "absolute", inset: "-3px", borderRadius: "50%",
                  border: "1px solid rgba(74,222,128,0.4)",
                  animation: "pulse 2s ease-out infinite",
                }} />
              </div>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
                Open to new grad SWE roles · May 2026
              </span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.4); opacity: 0; }
        }
      `}</style>
    </section>
  );
}