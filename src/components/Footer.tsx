"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Footer() {
  const pathname = usePathname();
  
  // Hide footer on lesson pages
  if (pathname.includes("/lesson/")) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "4rem", marginBottom: "4rem" }}>
          <div>
            <Link href="/" className="logo" style={{ display: "block", marginBottom: "1.2rem" }}>IELTS PRO</Link>
            <p style={{ maxWidth: "280px", fontSize: "0.9rem" }}>
              Empowering 50,000+ students worldwide to achieve their target Band Score with AI-powered precision training.
            </p>
            <div className="flex gap-4" style={{ marginTop: "2rem" }}>
              <div className="stat-pill">📚 50k+ Students</div>
              <div className="stat-pill">⭐ 98% Success</div>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: "1.5rem", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)" }}>Platform</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li><Link href="/courses" className="nav-link" style={{ padding: "0" }}>All Courses</Link></li>
              <li><Link href="/#about" className="nav-link" style={{ padding: "0" }}>Our Method</Link></li>
              <li><Link href="/#news" className="nav-link" style={{ padding: "0" }}>IELTS News</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: "1.5rem", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)" }}>Support</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <li><Link href="#" className="nav-link" style={{ padding: "0" }}>Help Center</Link></li>
              <li><Link href="#" className="nav-link" style={{ padding: "0" }}>Privacy Policy</Link></li>
              <li><Link href="#" className="nav-link" style={{ padding: "0" }}>Terms of Use</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: "1.5rem", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)" }}>Contact</h4>
            <div className="card" style={{ padding: "1.5rem", background: "var(--surface-2)" }}>
              <p style={{ fontWeight: 700, color: "var(--text-1)", marginBottom: "0.3rem" }}>John Doe</p>
              <p style={{ fontSize: "0.8rem", marginBottom: "0.8rem" }}>Lead Academic Coordinator</p>
              <p style={{ color: "var(--primary)", fontWeight: 600 }}>+1 (555) 000-1234</p>
            </div>
            <div className="flex gap-2" style={{ marginTop: "1.5rem" }}>
              <input type="email" placeholder="your@email.com" className="input-field" style={{ flex: 1 }} />
              <button className="btn btn-primary" style={{ padding: "0 1.2rem" }}>→</button>
            </div>
          </div>
        </div>

        <div style={{ paddingTop: "2rem", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: "0.85rem" }}>© 2026 IELTS Pro Learning Center. All rights reserved.</p>
          <div className="flex gap-4">
            <span style={{ fontSize: "1.3rem", cursor: "pointer", opacity: 0.6 }}>𝕏</span>
            <span style={{ fontSize: "1.3rem", cursor: "pointer", opacity: 0.6 }}>in</span>
            <span style={{ fontSize: "1.3rem", cursor: "pointer", opacity: 0.6 }}>▶</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
