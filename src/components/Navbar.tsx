"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const isLessonPage = pathname.includes("/lesson/");

  if (isLessonPage) {
    return (
      <header className="header">
        <div className="container flex justify-between items-center" style={{ height: "100%" }}>
          <div className="flex items-center gap-4">
            <Link href="/" className="logo">IELTS <span style={{ color: "var(--primary)" }}>PRO</span></Link>
            <span style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>|</span>
            <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-3)" }}>Learning Mode</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/courses" className="btn btn-secondary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}>
              Exit
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="container flex justify-between items-center" style={{ height: "100%" }}>
        <Link href="/" className="logo">
          IELTS <span style={{ color: "var(--primary)" }}>PRO</span>
        </Link>

        <nav className="md-flex items-center gap-8" style={{ display: undefined }}>
          <Link href="/courses" className="nav-link">Courses</Link>
          <Link href="/teacher" className="nav-link" style={{ fontWeight: 600, color: "var(--primary)" }}>Teacher</Link>
          <Link href="/#about" className="nav-link">About Us</Link>
          <Link href="/#news" className="nav-link">News</Link>
        </nav>

        <div className="md-flex items-center gap-4" style={{ display: undefined }}>
          <ThemeToggle />
          <Link href="/login" className="nav-link" style={{ fontWeight: 600 }}>Sign In</Link>
          <Link href="/register" className="btn btn-primary" style={{ padding: "0.75rem 2rem" }}>
            Get Started
          </Link>
        </div>

        <button className="md-hidden" style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-1)" }}>☰</button>
      </div>
    </header>
  );
}
