"use client";

import SkillGlobe from "@/ui/Skillglobe";
import { useEffect, useRef } from "react";

interface Dot {
  ox: number;
  oy: number;
  x: number;
  y: number;
}

const COLS = 32;
const ROWS = 20;
const RADIUS = 130;
const STRENGTH = 65;
const LERP = 0.1;

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const dotsRef = useRef<Dot[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function buildDots(W: number, H: number) {
      const gapX = W / COLS;
      const gapY = H / ROWS;
      dotsRef.current = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const ox = gapX * c + gapX / 2;
          const oy = gapY * r + gapY / 2;
          dotsRef.current.push({ ox, oy, x: ox, y: oy });
        }
      }
    }

    function resize() {
      const { width, height } = container!.getBoundingClientRect();
      canvas!.width = width;
      canvas!.height = height;
      buildDots(width, height);
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function tick() {
      const W = canvas!.width;
      const H = canvas!.height;
      ctx!.clearRect(0, 0, W, H);

      const { x: mx, y: my } = mouseRef.current;

      for (const d of dotsRef.current) {
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let tx = d.ox;
        let ty = d.oy;

        if (dist < RADIUS && dist > 0) {
          const force = (1 - dist / RADIUS) * STRENGTH;
          tx = d.ox + (dx / dist) * force;
          ty = d.oy + (dy / dist) * force;
        }

        d.x = lerp(d.x, tx, LERP);
        d.y = lerp(d.y, ty, LERP);

        const proximity = Math.max(0, 1 - dist / RADIUS);
        const radius = 1.6 + proximity * 2;
        const alpha = 0.15 + proximity * 0.7;

        ctx!.beginPath();
        ctx!.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(127, 119, 221, ${alpha})`;
        ctx!.fill();
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    function onMouseLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }

    resize();
    tick();
    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "600px",
        background: "#0a0a0f",
        overflow: "hidden",
        cursor: "none",
      }}
    >
      {/* Dots canvas — full background */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      />

      {/* Split layout — sits above canvas */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          padding: "10px 80px",
          gap: "60px",
        }}
      >
        {/* LEFT — text + links */}
        <div
          style={{
            flex: 1,
            padding: "40px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.35)",
              margin: "0 0 16px",
              fontFamily: "monospace",
              textTransform: "uppercase",
            }}
          >
            Software Engineer
          </p>

          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 64px)",
              fontWeight: 500,
              color: "#ffffff",
              margin: "0 0 8px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Sharvari
          </h1>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 64px)",
              fontWeight: 500,
              color: "#7f77dd",
              margin: "0 0 24px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Salgaonkar
          </h1>

          <p
            style={{
              fontSize: "clamp(14px, 1.2vw, 16px)",
              color: "rgba(255,255,255,0.45)",
              margin: "0 0 40px",
              maxWidth: "380px",
              lineHeight: 1.8,
            }}
          >
            Building intelligent systems at the intersection of
            full-stack engineering and ML/NLP.
          </p>

          {/* CTA buttons — re-enable pointer events */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              pointerEvents: "auto",
              flexWrap: "wrap",
            }}
          >
            <a
              href="#projects"
              style={{
                padding: "10px 24px",
                background: "#7f77dd",
                color: "#fff",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              View projects
            </a>
            <a
              href="#contact"
              style={{
                padding: "10px 24px",
                background: "transparent",
                color: "rgba(255,255,255,0.7)",
                border: "0.5px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Get in touch
            </a>
          </div>

          {/* Social links */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "32px",
              pointerEvents: "auto",
            }}
          >
            {[
              { label: "GitHub", href: "https://github.com/sharvary27" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/sharvarisalgaonkar/" },
              { label: "Resume", href: "/resume.pdf" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.35)",
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.9)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.35)")
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — abstract decorative shape */}
       <SkillGlobe size={700}/>
      </div>
    </section>
  );
}