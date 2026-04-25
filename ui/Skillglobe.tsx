"use client";

import { useEffect, useRef } from "react";

const DEFAULT_SKILLS = [
  "React", "TypeScript", "Next.js",
  "Python", "NestJS", "PostgreSQL",
  "AWS", "Docker", "LangChain",
  "Kafka", "GraphQL", "Kubernetes",
];

interface SkillPoint {
  label: string;
  phi: number;
  theta: number;
}

interface Props {
  skills?: string[];
  size?: number;
}

export default function SkillGlobe({ skills = DEFAULT_SKILLS, size = 380 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const rotationRef = useRef({ y: 0, x: 0.3 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.39; // radius scales with size

    // Distribute skills evenly using golden spiral
    const points: SkillPoint[] = skills.map((label, i) => ({
      label,
      phi: Math.acos(1 - (2 * (i + 0.5)) / skills.length),
      theta: Math.PI * (1 + Math.sqrt(5)) * i,
    }));

    function project(x: number, y: number, z: number) {
      const fov = 500;
      const scale = fov / (fov + z + R);
      return { sx: cx + x * scale, sy: cy + y * scale };
    }

    function rotate(x0: number, y0: number, z0: number, ry: number, rx: number) {
      const x1 = x0 * Math.cos(ry) + z0 * Math.sin(ry);
      const z1 = -x0 * Math.sin(ry) + z0 * Math.cos(ry);
      const y2 = y0 * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = y0 * Math.sin(rx) + z1 * Math.cos(rx);
      return { x: x1, y: y2, z: z2 };
    }

    function draw() {
      ctx!.clearRect(0, 0, size, size);
      const ry = rotationRef.current.y;
      const rx = rotationRef.current.x;

      // --- Latitude lines ---
      for (let lat = -60; lat <= 60; lat += 30) {
        const latR = (lat * Math.PI) / 180;
        const isEquator = lat === 0;
        ctx!.lineWidth = isEquator ? 1 : 0.6;

        for (let seg = 0; seg < 360; seg += 4) {
          const l1 = (seg * Math.PI) / 180;
          const l2 = ((seg + 4) * Math.PI) / 180;
          const r1 = rotate(R * Math.cos(latR) * Math.cos(l1), R * Math.sin(latR), R * Math.cos(latR) * Math.sin(l1), ry, rx);
          const r2 = rotate(R * Math.cos(latR) * Math.cos(l2), R * Math.sin(latR), R * Math.cos(latR) * Math.sin(l2), ry, rx);
          const depth = (r1.z + R) / (2 * R);
          const alpha = isEquator ? 0.18 + depth * 0.42 : 0.1 + depth * 0.32;
          ctx!.strokeStyle = `rgba(127,119,221,${alpha})`;
          ctx!.beginPath();
          const p1 = project(r1.x, r1.y, r1.z);
          const p2 = project(r2.x, r2.y, r2.z);
          ctx!.moveTo(p1.sx, p1.sy);
          ctx!.lineTo(p2.sx, p2.sy);
          ctx!.stroke();
        }
      }

      // --- Longitude lines ---
      for (let lon = 0; lon < 360; lon += 30) {
        const lonR = (lon * Math.PI) / 180;
        ctx!.lineWidth = 0.6;

        for (let seg = -90; seg < 90; seg += 4) {
          const la1 = (seg * Math.PI) / 180;
          const la2 = ((seg + 4) * Math.PI) / 180;
          const r1 = rotate(R * Math.cos(la1) * Math.cos(lonR), R * Math.sin(la1), R * Math.cos(la1) * Math.sin(lonR), ry, rx);
          const r2 = rotate(R * Math.cos(la2) * Math.cos(lonR), R * Math.sin(la2), R * Math.cos(la2) * Math.sin(lonR), ry, rx);
          const depth = (r1.z + R) / (2 * R);
          ctx!.strokeStyle = `rgba(127,119,221,${0.1 + depth * 0.28})`;
          ctx!.beginPath();
          const p1 = project(r1.x, r1.y, r1.z);
          const p2 = project(r2.x, r2.y, r2.z);
          ctx!.moveTo(p1.sx, p1.sy);
          ctx!.lineTo(p2.sx, p2.sy);
          ctx!.stroke();
        }
      }

      // --- Outer ring ---
      ctx!.beginPath();
      ctx!.arc(cx, cy, R + 1, 0, Math.PI * 2);
      ctx!.strokeStyle = "rgba(127,119,221,0.3)";
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      ctx!.beginPath();
      ctx!.arc(cx, cy, R + 6, 0, Math.PI * 2);
      ctx!.strokeStyle = "rgba(127,119,221,0.08)";
      ctx!.lineWidth = 4;
      ctx!.stroke();

      // --- Skill labels ---
      const computed = points.map((pt) => {
        const x0 = R * Math.sin(pt.phi) * Math.cos(pt.theta);
        const y0 = R * Math.cos(pt.phi);
        const z0 = R * Math.sin(pt.phi) * Math.sin(pt.theta);
        const r = rotate(x0, y0, z0, ry, rx);
        const p = project(r.x, r.y, r.z);
        const depth = (r.z + R) / (2 * R);
        return {
          label: pt.label,
          sx: p.sx,
          sy: p.sy,
          z: r.z,
          depth,
          isFront: r.z > -R * 0.1,
        };
      });

      // Sort back to front so front labels render on top
      computed.sort((a, b) => a.z - b.z);

      for (const pt of computed) {
        const alpha = pt.isFront ? 0.4 + pt.depth * 0.6 : 0.07 + pt.depth * 0.15;
        const fontSize = pt.isFront ? Math.round(10 + pt.depth * 4) : 9;

        // Pill background for prominent front labels
        if (pt.isFront && pt.depth > 0.55) {
          const textWidth = pt.label.length * fontSize * 0.6 + 14;
          const pillH = fontSize + 8;
          ctx!.fillStyle = `rgba(127,119,221,${pt.depth * 0.15})`;
          ctx!.beginPath();
          ctx!.roundRect(pt.sx - textWidth / 2, pt.sy - pillH / 2, textWidth, pillH, 4);
          ctx!.fill();
        }

        ctx!.font = `${pt.isFront ? 500 : 400} ${fontSize}px monospace`;
        ctx!.fillStyle = pt.isFront
          ? `rgba(210,207,255,${alpha})`
          : `rgba(127,119,221,${alpha})`;
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        ctx!.fillText(pt.label, pt.sx, pt.sy);
      }

      rotationRef.current.y += 0.004;
      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => cancelAnimationFrame(rafRef.current);
  }, [skills, size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${size}px`, height: `${size}px`, maxWidth: "100%" }}
    />
  );
}