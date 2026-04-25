"use client";

import { useState, useRef, useEffect } from "react";
import emailjs from "emailjs-com";

// ← Replace these with your EmailJS credentials
const EMAILJS_SERVICE_ID = "service_je9sbun";
const EMAILJS_TEMPLATE_ID = "template_se19l48";
const EMAILJS_PUBLIC_KEY = "oAds-A5_MKMmQXDR6";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [lines, setLines] = useState<string[]>([
    "Welcome to Sharvari's terminal.",
    "Type your details below to get in touch.",
    "",
  ]);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleFocus(field: string, prompt: string) {
    setActiveField(field);
    setLines((prev) => [...prev, `$ ${prompt}`]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setLines((prev) => [...prev, "", "Error: all fields are required.", ""]);
      return;
    }

    setLoading(true);
    setLines((prev) => [
      ...prev,
      "",
      `$ submit --name="${form.name}" --email="${form.email}"`,
      "Sending message...",
    ]);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setLines((prev) => [
        ...prev,
        "✓ Message sent successfully!",
        `✓ Thanks ${form.name}, I'll get back to you soon.`,
        "",
      ]);
      setSubmitted(true);
    } catch {
      setLines((prev) => [
        ...prev,
        "Error: failed to send message. Please try again.",
        "",
      ]);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: `1px solid ${activeField === field ? "rgba(127,119,221,0.6)" : "rgba(255,255,255,0.1)"}`,
    color: "#fff",
    fontSize: "14px",
    fontFamily: "monospace",
    padding: "8px 0",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  });

  const titleBar = (filename: string) => (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "10px 16px",
      background: "rgba(255,255,255,0.03)",
      borderBottom: "0.5px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f57" }} />
      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#febc2e" }} />
      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28c840" }} />
      <span style={{
        fontSize: "12px",
        color: "rgba(255,255,255,0.3)",
        fontFamily: "monospace",
        marginLeft: "8px",
      }}>
        {filename}
      </span>
    </div>
  );

  return (
    <section
      id="contact"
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
          Get in touch
        </p>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 500,
          color: "#ffffff",
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}>
          Contact
        </h2>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "40px",
        maxWidth: "1000px",
      }}>

        {/* LEFT — terminal log */}
        <div style={{
          background: "#0d0d14",
          border: "0.5px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}>
          {titleBar("contact.sh")}
          <div
            ref={terminalRef}
            style={{
              padding: "20px",
              flexGrow: 1,
              overflowY: "auto",
              minHeight: "280px",
              maxHeight: "360px",
            }}
          >
            {lines.map((line, i) => (
              <div key={i} style={{
                fontFamily: "monospace",
                fontSize: "13px",
                lineHeight: "1.8",
                color: line.startsWith("$")
                  ? "rgba(127,119,221,0.9)"
                  : line.startsWith("✓")
                  ? "#4ade80"
                  : line.startsWith("Error")
                  ? "#f87171"
                  : line === ""
                  ? undefined
                  : "rgba(255,255,255,0.5)",
                minHeight: line === "" ? "12px" : undefined,
              }}>
                {line || "\u00A0"}
              </div>
            ))}

            {/* Blinking cursor */}
            {!submitted && (
              <span style={{
                display: "inline-block",
                width: "8px",
                height: "14px",
                background: "#7f77dd",
                animation: "blink 1s step-end infinite",
                verticalAlign: "middle",
                marginLeft: "2px",
              }} />
            )}
          </div>
        </div>

        {/* RIGHT — form */}
        <div style={{
          background: "#0d0d14",
          border: "0.5px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          overflow: "hidden",
        }}>
          {titleBar("message.sh")}

          <form onSubmit={handleSubmit} style={{
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}>

            {/* Name */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "13px", color: "rgba(127,119,221,0.8)", fontFamily: "monospace" }}>$</span>
                <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                  enter --name
                </label>
              </div>
              <input
                type="text"
                value={form.name}
                placeholder="Your name"
                disabled={submitted || loading}
                onChange={(e) => handleChange("name", e.target.value)}
                onFocus={() => handleFocus("name", "enter --name")}
                onBlur={() => setActiveField(null)}
                style={inputStyle("name")}
              />
            </div>

            {/* Email */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "13px", color: "rgba(127,119,221,0.8)", fontFamily: "monospace" }}>$</span>
                <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                  enter --email
                </label>
              </div>
              <input
                type="email"
                value={form.email}
                placeholder="hello@example.com"
                disabled={submitted || loading}
                onChange={(e) => handleChange("email", e.target.value)}
                onFocus={() => handleFocus("email", "enter --email")}
                onBlur={() => setActiveField(null)}
                style={inputStyle("email")}
              />
            </div>

            {/* Message */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "13px", color: "rgba(127,119,221,0.8)", fontFamily: "monospace" }}>$</span>
                <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                  enter --message
                </label>
              </div>
              <textarea
                value={form.message}
                placeholder="Hey Sharvari, I'd love to connect..."
                disabled={submitted || loading}
                rows={4}
                onChange={(e) => handleChange("message", e.target.value)}
                onFocus={() => handleFocus("message", "enter --message")}
                onBlur={() => setActiveField(null)}
                style={{
                  ...inputStyle("message"),
                  resize: "none",
                  borderBottom: `1px solid ${activeField === "message"
                    ? "rgba(127,119,221,0.6)"
                    : "rgba(255,255,255,0.1)"}`,
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitted || loading}
              style={{
                background: submitted
                  ? "rgba(74,222,128,0.1)"
                  : "rgba(127,119,221,0.15)",
                border: `0.5px solid ${submitted
                  ? "rgba(74,222,128,0.4)"
                  : "rgba(127,119,221,0.4)"}`,
                borderRadius: "8px",
                padding: "12px",
                color: submitted ? "#4ade80" : "#b4b0ff",
                fontFamily: "monospace",
                fontSize: "13px",
                cursor: submitted || loading ? "default" : "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => {
                if (!submitted && !loading)
                  (e.currentTarget).style.background = "rgba(127,119,221,0.25)";
              }}
              onMouseLeave={(e) => {
                if (!submitted && !loading)
                  (e.currentTarget).style.background = "rgba(127,119,221,0.15)";
              }}
            >
              {loading
                ? "$ sending..."
                : submitted
                ? "✓ message sent"
                : "$ send --message"}
            </button>
          </form>
        </div>
      </div>

      {/* Social links */}
      <div style={{
        display: "flex",
        gap: "24px",
        marginTop: "40px",
        maxWidth: "1000px",
      }}>
        {[
          { label: "github", href: "https://github.com/" },
          { label: "linkedin", href: "https://linkedin.com/" },
          { label: "email", href: "mailto:ssalgaonkar@binghamton.edu" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.3)",
              textDecoration: "none",
              fontFamily: "monospace",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(180,175,255,0.9)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.3)")
            }
          >
            ~/{link.label}
          </a>
        ))}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        input::placeholder, textarea::placeholder {
          color: rgba(255,255,255,0.2);
        }
        input:disabled, textarea:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </section>
  );
}