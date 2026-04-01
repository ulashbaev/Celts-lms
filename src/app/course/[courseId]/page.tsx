"use client";

import { useParams, useRouter } from "next/navigation";
import { COURSES } from "@/data/courses";
import Link from "next/link";
import { useState } from "react";

export default function CourseDashboard() {
  const { courseId } = useParams();
  const router = useRouter();
  const course = COURSES.find(c => c.id === courseId);
  const [openModule, setOpenModule] = useState<number>(0);

  if (!course) {
    return <div className="container" style={{ padding: "4rem 1.25rem" }}>Course not found.</div>;
  }

  return (
    <div className="animate-up">
      {/* Hero Banner */}
      <section className="cta-banner" style={{ margin: "0", borderRadius: 0, padding: "4rem 0" }}>
        <div className="container">
          <div className="flex gap-2" style={{ marginBottom: "1rem" }}>
            {course.tags.map(tag => (
              <span key={tag} style={{ padding: "0.25rem 0.75rem", borderRadius: "var(--radius-full)", background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.8)", fontSize: "0.75rem", fontWeight: 500 }}>
                {tag}
              </span>
            ))}
          </div>
          <h1 style={{ color: "#fff", fontSize: "2.5rem", marginBottom: "1rem", maxWidth: "600px" }}>{course.title}</h1>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: "1.125rem", maxWidth: "550px" }}>{course.description}</p>
          <div className="flex gap-6" style={{ marginTop: "2rem" }}>
            {[
              { val: "10", label: "Modules" },
              { val: `${course.modules.length * 12}`, label: "Lessons" },
              { val: "AI", label: "Powered" },
            ].map(s => (
              <div key={s.label}>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "1.5rem" }}>{s.val}</div>
                <div style={{ color: "rgba(255,255,255,.5)", fontSize: "0.8rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container" style={{ padding: "3rem 1.25rem 5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem", alignItems: "start" }}>
          {/* Left — Curriculum */}
          <div>
            <h2 style={{ marginBottom: "0.5rem" }}>Curriculum</h2>
            <p style={{ marginBottom: "2rem", fontSize: "0.875rem" }}>
              Master every aspect of IELTS with our structured learning path.
            </p>

            <div className="flex flex-col gap-3">
              {course.modules.map((mod, idx) => (
                <div key={mod.id} className="card" style={{ padding: 0 }}>
                  {/* Module Header */}
                  <button
                    onClick={() => setOpenModule(openModule === idx ? -1 : idx)}
                    className="flex justify-between items-center w-full"
                    style={{
                      padding: "1.25rem 1.5rem",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      width: "100%",
                      color: "var(--text-1)",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span style={{
                        width: "32px", height: "32px", borderRadius: "var(--radius-full)",
                        background: openModule === idx ? "var(--primary)" : "var(--bg-alt)",
                        color: openModule === idx ? "#fff" : "var(--text-3)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "0.8rem", fontWeight: 700, flexShrink: 0,
                      }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: "1rem" }}>{mod.title}</span>
                    </div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", flexShrink: 0 }}>
                      {mod.lessons.length} lessons
                    </span>
                  </button>

                  {/* Module Lessons */}
                  {openModule === idx && (
                    <div style={{ borderTop: "1px solid var(--border)", padding: "0.5rem" }}>
                      {mod.lessons.map((lesson, lIdx) => (
                        <Link
                          key={lesson.id}
                          href={`/course/${courseId}/lesson/${lesson.id}`}
                          className="flex items-center gap-3"
                          style={{
                            padding: "0.875rem 1.25rem",
                            borderRadius: "var(--radius)",
                            color: "var(--text-2)",
                            fontSize: "0.875rem",
                            transition: "background 0.15s",
                            textDecoration: "none",
                          }}
                          onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-alt)")}
                          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                        >
                          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", width: "24px" }}>
                            {String(lIdx + 1).padStart(2, "0")}
                          </span>
                          <span style={{ flex: 1 }}>{lesson.title}</span>
                          {lIdx === 0 ? (
                            <span style={{ color: "var(--green)", fontSize: "0.75rem", fontWeight: 600 }}>Free</span>
                          ) : (
                            <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>🔒</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Enrollment Card */}
          <div style={{ position: "sticky", top: "calc(var(--header-h) + 1.5rem)" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--text-1)" }}>{course.price}</span>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>Lifetime access</p>
              </div>

              <button
                className="btn btn-primary w-full"
                style={{ justifyContent: "center", padding: "1rem", fontSize: "1rem", marginBottom: "1.25rem" }}
                onClick={() => router.push(`/course/${courseId}/lesson/${course.modules[0]?.lessons[0]?.id}`)}
              >
                Enroll Now
              </button>

              <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  "10 comprehensive modules",
                  "120+ interactive lessons",
                  "AI-powered assessments",
                  "Expert teacher review",
                  "Certificate of completion",
                  "Lifetime access",
                ].map(f => (
                  <li key={f} className="flex items-center gap-2" style={{ fontSize: "0.875rem", color: "var(--text-2)" }}>
                    <span style={{ color: "var(--green)", flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust */}
            <div className="flex justify-center gap-4" style={{ marginTop: "1rem", flexWrap: "wrap" }}>
              {["🔒 Secure Payment", "📱 Mobile Access"].map(t => (
                <span key={t} className="stat-pill">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
