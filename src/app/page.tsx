"use client";

import Link from "next/link";
import { COURSES } from "@/data/courses";

export default function Home() {
  return (
    <div>
      {/* Hero Section — Mohirdev style rounded gray bg */}
      <section className="hero animate-up">
        <p style={{ color: "var(--primary)", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          IELTS Pro Online Learning Platform
        </p>
        <h1 style={{ maxWidth: "700px", margin: "0 auto 2.5rem" }}>
          Master IELTS with AI-Powered Training
        </h1>
        <div className="flex justify-center gap-4" style={{ flexWrap: "wrap" }}>
          <Link href="/courses" className="btn btn-primary" style={{ padding: "1rem 2.75rem", boxShadow: "0 20px 25px -5px rgba(63,156,251,.3)" }}>
            Start Learning
          </Link>
        </div>
      </section>

      {/* Stats Row — Like Mohirdev's counter section */}
      <div className="container" style={{ padding: "3.5rem 1.25rem" }}>
        <div className="flex justify-center gap-12" style={{ flexWrap: "wrap", textAlign: "center" }}>
          {[
            { num: "50 000+", label: "Total students on our platform" },
            { num: "10", label: "Course modules available" },
            { num: "120+", label: "Interactive lessons" },
          ].map((s) => (
            <div key={s.num}>
              <div style={{ color: "var(--primary)", fontWeight: 700, fontSize: "2.25rem", marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>{s.num}</div>
              <p style={{ fontSize: "1rem", maxWidth: "220px" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Two-Card CTA — Mohirdev's Courses + Kasblar style */}
      <section className="container">
        <div className="grid grid-cols-2" style={{ gap: "1rem" }}>
          {/* Courses Card */}
          <Link href="/courses" className="cta-banner-blue" style={{ display: "flex", flexDirection: "column", padding: "2.5rem", color: "#fff", textDecoration: "none", borderRadius: "var(--radius-lg)" }}>
            <span style={{ fontSize: "4rem", marginBottom: "1rem" }}>📚</span>
            <h3 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: "0.75rem" }}>Courses</h3>
            <p style={{ color: "rgba(255,255,255,.8)", marginBottom: "2rem", fontSize: "1rem" }}>
              Short-duration courses covering specific IELTS skills. Fill the gaps in your knowledge.
            </p>
            <div style={{ marginTop: "auto" }}>
              <span style={{ display: "inline-block", border: "1px solid rgba(200,227,254,.5)", padding: "0.75rem 1.25rem", borderRadius: "0.375rem", fontSize: "0.875rem", fontWeight: 500 }}>
                {COURSES.length} courses →
              </span>
            </div>
          </Link>

          {/* Practice Card */}
          <Link href="/courses" className="cta-banner" style={{ display: "flex", flexDirection: "column", padding: "2.5rem", color: "#fff", textDecoration: "none", borderRadius: "var(--radius-lg)" }}>
            <span style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎯</span>
            <h3 style={{ color: "#fff", fontSize: "1.5rem", marginBottom: "0.75rem" }}>Practice Tests</h3>
            <p style={{ color: "rgba(255,255,255,.7)", marginBottom: "2rem", fontSize: "1rem" }}>
              Full IELTS mock exams with AI-powered scoring. Get ready for the real test.
            </p>
            <div style={{ marginTop: "auto" }}>
              <span style={{ display: "inline-block", border: "1px solid rgba(97,105,112,.5)", padding: "0.75rem 1.25rem", borderRadius: "0.375rem", fontSize: "0.875rem", fontWeight: 500 }}>
                15 practice sets →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="flex justify-between items-end" style={{ marginBottom: "2.5rem" }}>
            <h2>Expert-Led Courses</h2>
            <Link href="/courses" className="nav-link" style={{ fontWeight: 600, color: "var(--primary)" }}>View All →</Link>
          </div>

          <div className="grid grid-cols-3" style={{ gap: "1.5rem" }}>
            {COURSES.map(course => (
              <div key={course.id} className="card" style={{ display: "flex", flexDirection: "column" }}>
                <div className="flex justify-between items-center" style={{ marginBottom: "1.25rem" }}>
                  <span className={`badge ${course.featured ? 'badge-primary' : 'badge-outline'}`}>
                    {course.featured ? 'Featured' : 'Standard'}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: "1.125rem", color: "var(--primary)" }}>{course.price}</span>
                </div>
                <h4 style={{ marginBottom: "0.75rem" }}>{course.title}</h4>
                <p style={{ fontSize: "0.875rem", marginBottom: "1.25rem", flex: 1 }}>{course.description}</p>
                <div className="flex gap-2" style={{ marginBottom: "1.25rem", flexWrap: "wrap" }}>
                  {course.tags.map(tag => (
                    <span key={tag} className="badge badge-outline" style={{ fontSize: "0.7rem" }}>{tag}</span>
                  ))}
                </div>
                <div style={{ padding: "0.875rem 0", borderTop: "1px solid var(--border)", marginBottom: "1.25rem" }}>
                  <p style={{ fontSize: "0.875rem" }}>
                    <strong>10</strong> Modules · <strong>{course.modules.length * 12}</strong> Lessons
                  </p>
                </div>
                <Link href={`/course/${course.id}`} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  View Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: "5rem 0", background: "var(--bg-alt)" }}>
        <div className="container">
          <div className="grid grid-cols-2" style={{ alignItems: "center" }}>
            <div style={{ background: "var(--bg)", borderRadius: "var(--radius-lg)", height: "400px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <div style={{ width: "80%", height: "80%", borderRadius: "var(--radius-lg)", background: "linear-gradient(294.77deg, rgba(63,156,251,.1) 31.58%, rgba(57,216,142,.05) 176.85%)" }}></div>
              <div style={{ position: "absolute", textAlign: "center" }}>
                <p style={{ fontSize: "4rem", marginBottom: "0.5rem" }}>🚀</p>
                <h3 className="gradient-text" style={{ fontSize: "1.25rem" }}>Our Methodology</h3>
              </div>
            </div>
            <div style={{ paddingLeft: "3rem" }}>
              <p style={{ color: "var(--primary)", fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "1rem" }}>Why Choose Us</p>
              <h2 style={{ marginBottom: "1.5rem" }}>Pioneering the AI Feedback Loop</h2>
              <p style={{ marginBottom: "1.5rem", fontSize: "1rem" }}>
                Traditional online courses lack personalization. Our platform bridges this gap with state-of-the-art AI that analyzes your writing and speaking immediately.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  ["AI Plagiarism Check", "Ensure your work is unique and academic."],
                  ["Instant Analytics", "Understand your weak areas in Reading & Listening."],
                  ["Teacher Validation", "AI feedback is always validated by expert examiners."],
                ].map(([title, desc]) => (
                  <li key={title} className="flex items-center gap-3">
                    <span style={{ color: "var(--green)", fontSize: "1.25rem", flexShrink: 0 }}>✓</span>
                    <span><strong>{title}:</strong> {desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2>Latest IELTS Updates</h2>
            <p>Stay informed with the latest exam changes and preparation tips.</p>
          </div>
          <div className="grid grid-cols-3" style={{ gap: "1.5rem" }}>
            {[
              { date: "March 24, 2026", title: "New Computer-Based Features for 2026" },
              { date: "March 18, 2026", title: "Updated Band Descriptors Released" },
              { date: "March 10, 2026", title: "IELTS Online Registration Now Available" },
            ].map((n, i) => (
              <div key={i} className="card">
                <div style={{ height: "180px", borderRadius: "var(--radius)", background: "var(--bg-alt)", marginBottom: "1.25rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ opacity: 0.15, fontSize: "3rem" }}>📰</span>
                </div>
                <span style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: 600 }}>{n.date}</span>
                <h4 style={{ margin: "0.5rem 0 0.75rem", fontSize: "1.125rem" }}>{n.title}</h4>
                <p style={{ fontSize: "0.875rem" }}>The IELTS exam is introducing new updates and tools for test-takers worldwide...</p>
                <Link href="#" style={{ display: "block", marginTop: "1rem", fontWeight: 600, color: "var(--primary)", fontSize: "0.875rem" }}>Read More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA — Dark Mohirdev style */}
      <section className="container" style={{ paddingBottom: "5rem" }}>
        <div className="cta-banner" style={{ padding: "4rem", textAlign: "center", borderRadius: "var(--radius-lg)" }}>
          <h2 style={{ color: "#fff", marginBottom: "1rem", fontSize: "2rem" }}>Ready to Start Your Journey?</h2>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: "1.125rem", marginBottom: "2rem", maxWidth: "500px", margin: "0 auto 2rem" }}>
            Join over 50,000 students who have achieved their target band score with us.
          </p>
          <Link href="/register" className="btn" style={{ background: "#fff", color: "var(--primary)", borderColor: "#fff", padding: "1rem 2.5rem", fontWeight: 600 }}>
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
