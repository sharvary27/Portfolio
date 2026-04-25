"use client";

import { useState } from "react";

interface Project {
  title: string;
  period: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  paper?: string;
  highlight: string;
}

const PROJECTS: Project[] = [
  {
    title: "ReVoice",
    period: "Nov 2025",
    highlight: "Latency cut from 12s → under 5s",
    description:
      "Real-time speech fluency system that detects stuttering and regenerates corrected audio/video. Integrated Whisper, ElevenLabs, and Wav2Lip end-to-end via Flask APIs with optimized streaming and batching.",
    tags: ["Python", "Whisper", "ElevenLabs", "Wav2Lip", "Flask", "GenAI"],
    // github: "https://github.com/",
  },
  {
    title: "Social Media Toxicity & Market Sentiment",
    period: "Nov 2025",
    highlight: "2.6M posts · high-toxicity days → -0.61% market drop",
    description:
      "Multi-platform pipeline collecting posts from 4chan /pol/ and Reddit (r/politics, r/wallstreetbets, r/stocks) and scoring toxicity across 5 dimensions using Google's Perspective API. Correlated toxicity signals with S&P 500 returns and VIX volatility index.",
    tags: ["Python", "Perspective API", "TimescaleDB", "Reddit API", "Yahoo Finance API"],
    // github: "https://github.com/2025-Fall-CS-515/project-3-implementation-bytepair",
    // paper: "",
  },
  {
    title: "AI Powered Job Tracker",
    period: "Dec 2025",
    highlight: "Aggregates 4 job boards with zero manual search",
    description:
      "Job aggregation pipeline scraping Indeed, LinkedIn, Google Jobs, and ZipRecruiter with deduplication and sponsorship filtering. Integrated Gemini API to parse job descriptions, extract required skills, and score resume alignment automatically.",
    tags: ["Python", "Gemini API", "BeautifulSoup", "SQLite", "LangChain"],
    // github: "https://github.com/",
  },
  {
    title: "FinSplit",
    period: "Feb 2026",
    highlight: "Built at BU Hacks hackathon",
    description:
      "Expense splitting app with real-time sync, smart categorization, and settlement tracking. Built for teams and friend groups to manage shared costs without the back-and-forth.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    github: "https://github.com/sharvary27/CashCraft/tree/main/cashcraft",
    // demo: "",
  },
];

export default function ProjectsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="projects"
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
          Selected work
        </p>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 500,
          color: "#ffffff",
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}>
          Projects
        </h2>
      </div>

      {/* Project cards grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
      }}>
        {PROJECTS.map((project, i) => (
          <div
            key={project.title}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i
                ? "rgba(127,119,221,0.06)"
                : "rgba(255,255,255,0.02)",
              border: hovered === i
                ? "0.5px solid rgba(127,119,221,0.4)"
                : "0.5px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "28px",
              transition: "all 0.2s ease",
              cursor: "default",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* Title + period */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h3 style={{
                fontSize: "18px",
                fontWeight: 500,
                color: "#ffffff",
                margin: 0,
                letterSpacing: "-0.01em",
              }}>
                {project.title}
              </h3>
              <span style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.3)",
                fontFamily: "monospace",
                whiteSpace: "nowrap",
                marginLeft: "12px",
                paddingTop: "3px",
              }}>
                {project.period}
              </span>
            </div>

            {/* Highlight pill */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(127,119,221,0.1)",
              border: "0.5px solid rgba(127,119,221,0.25)",
              borderRadius: "6px",
              padding: "4px 10px",
              width: "fit-content",
            }}>
              <div style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "#7f77dd",
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: "12px",
                color: "rgba(180,175,255,0.9)",
                fontFamily: "monospace",
              }}>
                {project.highlight}
              </span>
            </div>

            {/* Description */}
            <p style={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.45)",
              margin: 0,
              lineHeight: 1.7,
              flexGrow: 1,
            }}>
              {project.description}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.4)",
                    background: "rgba(255,255,255,0.04)",
                    border: "0.5px solid rgba(255,255,255,0.08)",
                    borderRadius: "4px",
                    padding: "3px 8px",
                    fontFamily: "monospace",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "13px",
                    color: hovered === i ? "rgba(180,175,255,0.9)" : "rgba(255,255,255,0.35)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    fontFamily: "monospace",
                  }}
                >
                  GitHub →
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "13px",
                    color: hovered === i ? "rgba(180,175,255,0.9)" : "rgba(255,255,255,0.35)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    fontFamily: "monospace",
                  }}
                >
                  Live demo →
                </a>
              )}
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "13px",
                    color: hovered === i ? "rgba(180,175,255,0.9)" : "rgba(255,255,255,0.35)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    fontFamily: "monospace",
                  }}
                >
                  Paper →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}