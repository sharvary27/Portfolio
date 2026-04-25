"use client";

import { useEffect, useRef, useState } from "react";

interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

const EXPERIENCES: Experience[] = [
    {
    title: "Software Developer Intern",
    company: "MarketEQ",
    period: "Feb 2026 – Present",
    location: "Remote",
    bullets: [
      "Implemented RS256 JWT authentication with shared library across NestJS microservices",
      "Built RolesGuard and OwnerOrAdminGuard for portfolio-service endpoints",
      "Set up Cloudflare R2 pre-signed URL upload flows and resolved Docker monorepo build issues",
    ],
    tags: ["NestJS", "TypeScript", "JWT", "Cloudflare R2", "Docker"],
  },
  {
    title: "Software Engineering Intern",
    company: "Global Health Impact",
    period: "Aug 2025 – April 2026",
    location: "New York, NY",
    bullets: [
      "Built AWS Lambda batch processing pipelines reducing data latency by 30%",
      "Developed React/TypeScript dashboards improving user engagement by 78%",
      "Designed PostgreSQL schemas and optimized queries for large-scale health data",
    ],
    tags: ["AWS Lambda", "React", "TypeScript", "PostgreSQL"],
  },
  {
    title: "Graduate Assistant",
    company: "SUNY Binghamton",
    period: "Aug 2024 – Present",
    location: "Binghamton, NY",
    bullets: [
      "Supporting coursework and research in CS department",
      "Automated the Quiz generation process for 200+ students using Python scripts, saving 10+ hours weekly",
      "Assisting professors with grading, lab sessions, and student mentorship",
    ],
    tags: ["Microsoft Suite", "Python", "Teaching", "Mentorship"],
  },
  {
    title: "Software Developer",
    company: "Osho Diamonds",
    period: "Jun 2023 – May 2024",
    location: "Mumbai, India",
    bullets: [
      "Deployed 5+ order management REST APIs in Java and Spring Boot on Kubernetes handling 2K+ daily requests",
      "Integrated Kafka for async event processing across 4 distributed services",
      "Built JUnit test suite covering critical API paths, catching regressions pre-deploy",
    ],
    tags: ["Java", "Spring Boot", "Kubernetes", "Kafka", "JUnit"],
  },
];

export default function ExperienceSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, i]));
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="experience"
      style={{
        width: "100%",
        background: "#0a0a0f",
        padding: "100px 80px",
        boxSizing: "border-box",
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "80px" }}>
        <p style={{
          fontSize: "12px",
          letterSpacing: "0.2em",
          color: "rgba(255,255,255,0.35)",
          margin: "0 0 12px",
          fontFamily: "monospace",
          textTransform: "uppercase",
        }}>
          Where I've worked
        </p>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 500,
          color: "#ffffff",
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}>
          Experience
        </h2>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative", maxWidth: "1000px", margin: "0 auto" }}>

        {/* Center vertical line */}
        <div style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: "1px",
          background: "linear-gradient(to bottom, transparent, rgba(127,119,221,0.4) 10%, rgba(127,119,221,0.4) 90%, transparent)",
          transform: "translateX(-50%)",
        }} />

        {EXPERIENCES.map((exp, i) => {
          const isLeft = i % 2 === 0;
          const isVisible = visibleItems.has(i);

          return (
            <div
              key={exp.company + exp.period}
              ref={(el) => { itemRefs.current[i] = el; }}
              style={{
                display: "flex",
                justifyContent: isLeft ? "flex-end" : "flex-start",
                paddingBottom: "60px",
                position: "relative",
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                    ? "translateX(0)"
                    : isLeft ? "translateX(30px)" : "translateX(-30px)",
              }}
            >
              {/* Card — takes up just under half the width */}
              <div
                style={{
                  width: "calc(50% - 40px)",
                  background: "rgba(255,255,255,0.02)",
                  border: "0.5px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px",
                  padding: "24px 28px",
                  position: "relative",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(127,119,221,0.06)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(127,119,221,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {/* Connector line from card to center */}
                <div style={{
                  position: "absolute",
                  top: "32px",
                  [isLeft ? "left" : "right"]: "-40px",
                  width: "40px",
                  height: "1px",
                  background: "rgba(127,119,221,0.3)",
                }} />

                {/* Live dot on the center line */}
                <div style={{
                  position: "absolute",
                  top: "26px",
                  [isLeft ? "left" : "right"]: "-46px",
                  width: "13px",
                  height: "13px",
                  borderRadius: "50%",
                  background: "#7f77dd",
                  border: "2px solid #0a0a0f",
                  zIndex: 2,
                }}>
                  {/* Pulse ring — only on current/present roles */}
                  {exp.period.includes("Present") && (
                    <div style={{
                      position: "absolute",
                      inset: "-4px",
                      borderRadius: "50%",
                      border: "1.5px solid rgba(127,119,221,0.5)",
                      animation: "pulse 2s ease-out infinite",
                    }} />
                  )}
                </div>

                {/* Card content */}
                <div style={{ marginBottom: "4px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                  <div>
                    <h3 style={{
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#ffffff",
                      margin: "0 0 4px",
                      letterSpacing: "-0.01em",
                    }}>
                      {exp.title}
                    </h3>
                    <p style={{
                      fontSize: "14px",
                      color: "#7f77dd",
                      margin: 0,
                      fontWeight: 500,
                    }}>
                      {exp.company}
                    </p>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <p style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.3)",
                      margin: "0 0 2px",
                      fontFamily: "monospace",
                      whiteSpace: "nowrap",
                    }}>
                      {exp.period}
                    </p>
                    <p style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.2)",
                      margin: 0,
                      fontFamily: "monospace",
                    }}>
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div style={{
                  height: "1px",
                  background: "rgba(255,255,255,0.06)",
                  margin: "14px 0",
                }} />

                {/* Bullets */}
                <ul style={{ margin: "0 0 16px", padding: "0 0 0 16px" }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.45)",
                      lineHeight: 1.7,
                      marginBottom: "6px",
                    }}>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.4)",
                      background: "rgba(255,255,255,0.04)",
                      border: "0.5px solid rgba(255,255,255,0.08)",
                      borderRadius: "4px",
                      padding: "3px 8px",
                      fontFamily: "monospace",
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pulse animation keyframes */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </section>
  );
}