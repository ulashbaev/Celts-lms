"use client";

import { useState } from "react";
import Link from "next/link";
import { SUBMISSIONS, AssessmentSubmission } from "@/data/assessments";

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState<'pending' | 'graded'>('pending');

  const filteredSubmissions = SUBMISSIONS.filter(sub => sub.status === activeTab);

  return (
    <div className="animate-up" style={{ minHeight: "calc(100vh - var(--header-h))", background: "var(--bg-alt)", padding: "4rem 0" }}>
      <div className="container">
        <div style={{ marginBottom: "3rem" }}>
          <h1 className="text-4xl" style={{ marginBottom: "0.75rem" }}>Teacher Dashboard</h1>
          <p className="text-sm text-muted">Review and evaluate student assessment submissions.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4" style={{ marginBottom: "2.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "1rem" }}>
          <button
            onClick={() => setActiveTab('pending')}
            className={`btn ${activeTab === 'pending' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: "0.5rem 1.5rem", fontSize: "0.875rem" }}
          >
            Pending Review ({SUBMISSIONS.filter(s => s.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('graded')}
            className={`btn ${activeTab === 'graded' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ padding: "0.5rem 1.5rem", fontSize: "0.875rem" }}
          >
            Graded ({SUBMISSIONS.filter(s => s.status === 'graded').length})
          </button>
        </div>

        {/* Submissions List */}
        <div className="grid grid-cols-1" style={{ gap: "1.25rem" }}>
          {filteredSubmissions.length > 0 ? (
            filteredSubmissions.map((sub: AssessmentSubmission) => (
              <div key={sub.id} className="card" style={{ padding: "1.5rem 2rem", background: "var(--surface)", border: "1px solid var(--border)", transition: "all 0.2s" }}>
                <div className="flex justify-between items-center">
                  <div style={{ flex: 1 }}>
                    <div className="flex items-center gap-3" style={{ marginBottom: "0.5rem" }}>
                      <span className="text-lg font-bold" style={{ color: "var(--text-1)" }}>{sub.studentName}</span>
                      <span className="badge badge-outline" style={{ fontSize: "0.7rem" }}>{sub.id}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted">
                      <span><strong>Course:</strong> {sub.courseTitle}</span>
                      <span><strong>Module:</strong> {sub.moduleTitle}</span>
                      <span><strong>Date:</strong> {new Date(sub.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div style={{ textAlign: "right" }}>
                       <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--text-3)" }}>AI Plagiarism</div>
                       <span className={`badge ${sub.aiAnalysis.plagiarismScore > 10 ? 'badge-error' : 'badge-success'}`}>
                         {sub.aiAnalysis.plagiarismScore}%
                       </span>
                    </div>
                    
                    {sub.status === 'graded' && sub.scores && (
                      <div style={{ textAlign: "right", marginRight: "1rem" }}>
                        <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--text-3)" }}>Band Score</div>
                        <span className="text-xl font-black text-primary">{sub.scores.overall}</span>
                      </div>
                    )}

                    <Link href={`/teacher/assessment/${sub.id}`} className="btn btn-primary" style={{ padding: "0.75rem 1.75rem" }}>
                      {sub.status === 'pending' ? 'Review & Grade' : 'View Results'}
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card" style={{ padding: "4rem", textAlign: "center", background: "var(--surface)", border: "1px dashed var(--border)" }}>
              <p className="text-lg text-muted">No submissions found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
