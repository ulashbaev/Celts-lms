"use client";

import Link from "next/link";
import { COURSES } from "@/data/courses";
import { useState } from "react";

export default function CoursesPage() {
  const allTags = Array.from(new Set(COURSES.flatMap(c => c.tags)));
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const filtered = activeTag ? COURSES.filter(c => c.tags.includes(activeTag)) : COURSES;

  return (
    <div className="animate-up">
      {/* Page Header */}
      <section style={{ padding: "4rem 0 3rem", background: "var(--bg-alt)" }}>
        <div className="container">
          <p style={{ color: "var(--primary)", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Learning Tracks
          </p>
          <h1 style={{ marginBottom: "1rem" }}>All Courses</h1>
          <p style={{ maxWidth: "600px", fontSize: "1rem" }}>
            Explore our comprehensive IELTS preparation courses. Choose Academic or General Training to start your journey.
          </p>

          {/* Tag Filters */}
          <div className="flex gap-2" style={{ marginTop: "2rem", flexWrap: "wrap" }}>
            <button
              className={`btn ${!activeTag ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}
              onClick={() => setActiveTag(null)}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`btn ${activeTag === tag ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="container" style={{ padding: "3rem 1.25rem 5rem" }}>
        <div className="grid grid-cols-3" style={{ gap: "1.5rem" }}>
          {filtered.map(course => (
            <Link key={course.id} href={`/course/${course.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                {/* Thumbnail */}
                <div style={{
                  height: "180px",
                  borderRadius: "var(--radius)",
                  background: course.featured
                    ? "linear-gradient(81.98deg, #3F9CFB -3.96%, #007EFF 119.58%)"
                    : "linear-gradient(158.32deg, #2E5068 -14.25%, #142C3D 100.2%)",
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <span style={{ fontSize: "3rem", opacity: 0.3 }}>📖</span>
                  {course.featured && (
                    <span style={{
                      position: "absolute", top: "0.75rem", right: "0.75rem",
                      background: "rgba(255,255,255,.2)", backdropFilter: "blur(8px)",
                      padding: "0.25rem 0.75rem", borderRadius: "var(--radius-full)",
                      fontSize: "0.7rem", fontWeight: 600, color: "#fff",
                    }}>
                      ⭐ Featured
                    </span>
                  )}
                </div>

                <div className="flex gap-2" style={{ marginBottom: "0.75rem", flexWrap: "wrap" }}>
                  {course.tags.map(tag => (
                    <span key={tag} className="badge badge-outline" style={{ fontSize: "0.7rem" }}>{tag}</span>
                  ))}
                </div>

                <h4 style={{ marginBottom: "0.5rem", fontSize: "1.125rem" }}>{course.title}</h4>
                <p style={{ fontSize: "0.875rem", marginBottom: "1rem", flex: 1 }}>{course.description}</p>

                <div className="flex justify-between items-center" style={{ paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
                    {course.modules.length * 12} Lessons
                  </span>
                  <span style={{ fontWeight: 700, color: "var(--primary)", fontSize: "1.125rem" }}>{course.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
