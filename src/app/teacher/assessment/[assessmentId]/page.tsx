"use client";

import { useParams, useRouter } from "next/navigation";
import { SUBMISSIONS, AssessmentSubmission } from "@/data/assessments";
import { useState } from "react";
import Link from "next/link";

export default function AssessmentReview() {
  const { assessmentId } = useParams();
  const router = useRouter();
  const submission = SUBMISSIONS.find(s => s.id === assessmentId);

  const [scores, setScores] = useState({
    taskResponse: submission?.scores?.taskResponse || 6.0,
    coherenceCohesion: submission?.scores?.coherenceCohesion || 6.0,
    lexicalResource: submission?.scores?.lexicalResource || 6.0,
    grammaticalRange: submission?.scores?.grammaticalRange || 6.0,
  });

  const [feedback, setFeedback] = useState(submission?.teacherFeedback || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!submission) {
    return <div className="container" style={{ padding: "4rem" }}>Submission not found.</div>;
  }

  const overallBand = ((scores.taskResponse + scores.coherenceCohesion + scores.lexicalResource + scores.grammaticalRange) / 4).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/teacher");
    }, 1500);
  };

  const handleScoreChange = (criteria: keyof typeof scores, value: number) => {
    setScores(prev => ({ ...prev, [criteria]: value }));
  };

  return (
    <div className="animate-up" style={{ minHeight: "calc(100vh - var(--header-h))", background: "var(--bg-alt)", padding: "2rem 0" }}>
      <div className="container">
        {/* Navigation / Header */}
        <div style={{ marginBottom: "2rem" }}>
          <Link href="/teacher" style={{ fontSize: "0.875rem", color: "var(--primary)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            ← Back to Dashboard
          </Link>
          <div className="flex justify-between items-end" style={{ marginTop: "1rem" }}>
            <div>
               <h1 className="text-3xl" style={{ marginBottom: "0.5rem" }}>Review Assessment</h1>
               <p className="text-sm text-muted"><strong>Student:</strong> {submission.studentName} | <strong>Lesson:</strong> {submission.lessonTitle}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="badge badge-outline" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
                 Status: <strong style={{ color: submission.status === 'graded' ? 'var(--green)' : 'var(--red)' }}>{submission.status.toUpperCase()}</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2.5rem", alignItems: "start" }}>
          {/* Left Column — Student Essay and AI analysis */}
          <div className="flex flex-col gap-8">
            <div className="card" style={{ padding: "2.5rem", background: "var(--surface)", border: "none", boxShadow: "var(--shadow-lg)" }}>
              <h2 className="text-xl" style={{ marginBottom: "1.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "1rem" }}>Student Submission</h2>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8, fontSize: "1.05rem", color: "var(--text-1)" }}>
                {submission.submittedText}
              </div>
            </div>

            <div className="card" style={{ padding: "2rem", background: "var(--primary-glow)", border: "1px solid var(--primary)", borderLeft: "4px solid var(--primary)" }}>
              <div className="flex items-center gap-2" style={{ color: "var(--primary)", fontWeight: 700, marginBottom: "1rem" }}>
                <span>🤖 AI Analysis Result</span>
              </div>
              <div className="grid grid-cols-2" style={{ gap: "1.5rem" }}>
                <div>
                   <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--primary)" }}>Plagiarism Score</div>
                   <span className="text-xl font-black">{submission.aiAnalysis.plagiarismScore}%</span>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--primary)" }}>Coherence Score</div>
                  <span className="text-xl font-black">{submission.aiAnalysis.coherenceScore}/100</span>
                </div>
                <div style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  <div className="text-xs font-bold uppercase mb-1" style={{ color: "var(--primary)" }}>Word Count</div>
                  <span className="text-xl font-black">{submission.aiAnalysis.wordCount}</span>
                </div>
              </div>

              <div style={{ marginTop: "1.5rem", borderTop: "1px solid var(--primary-light)", paddingTop: "1rem" }}>
                  <div className="text-xs font-bold uppercase mb-2" style={{ color: "var(--primary)" }}>AI Flags</div>
                  <div className="flex flex-wrap gap-2">
                     {submission.aiAnalysis.keyFlags.map((flag, idx) => (
                       <span key={idx} className="badge" style={{ background: "rgba(63,156,251,0.2)", color: "var(--primary)", fontSize: "0.7rem", fontWeight: 700 }}>
                         {flag}
                       </span>
                     ))}
                  </div>
              </div>
            </div>
          </div>

          {/* Right Column — Grading Rubric & Feedback */}
          <div className="sticky" style={{ top: "var(--header-h)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2.5rem", border: "none", background: "var(--surface)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }}>
              <div className="flex justify-between items-center" style={{ marginBottom: "2rem" }}>
                 <h2 className="text-xl">Evaluation Sheet</h2>
                 <div style={{ textAlign: "right" }}>
                   <div className="text-xs font-bold uppercase" style={{ color: "var(--text-3)" }}>Overall Band</div>
                   <span className="text-4xl font-black text-primary">{overallBand}</span>
                 </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {[
                  { id: 'taskResponse', label: 'Task Response', icon: '🎯' },
                  { id: 'coherenceCohesion', label: 'Coherence & Cohesion', icon: '🔗' },
                  { id: 'lexicalResource', label: 'Lexical Resource', icon: '📖' },
                  { id: 'grammaticalRange', label: 'Grammatical Range', icon: '⚙️' },
                ].map((item) => (
                  <div key={item.id}>
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-xs font-bold uppercase mr-2" style={{ color: "var(--text-3)" }}>{item.icon} {item.label}</label>
                       <span className="text-sm font-black text-primary">{scores[item.id as keyof typeof scores]} / 9.0</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="9"
                      step="0.5"
                      value={scores[item.id as keyof typeof scores]}
                      onChange={(e) => handleScoreChange(item.id as keyof typeof scores, parseFloat(e.target.value))}
                      style={{ width: "100%", accentColor: "var(--primary)", height: "4px", borderRadius: "10px", appearance: "none", background: "#E2E8F0" }}
                    />
                  </div>
                ))}

                <div style={{ marginTop: "1rem" }}>
                   <label className="text-xs font-bold uppercase mb-2 block" style={{ color: "var(--text-3)" }}>Detailed Teacher Feedback</label>
                   <textarea
                     className="input-field"
                     placeholder="Provide constructive feedback for the student..."
                     style={{ minHeight: "180px", fontSize: "0.95rem" }}
                     value={feedback}
                     onChange={(e) => setFeedback(e.target.value)}
                     required
                   ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full"
                  style={{ padding: "1rem", fontSize: "1rem", fontWeight: 700, marginTop: "1rem", borderRadius: "var(--radius-lg)" }}
                >
                  {isSubmitting ? 'Evaluating...' : submission.status === 'graded' ? 'Update Evaluation' : 'Confirm Evaluation & Submit'}
                </button>
              </form>
            </div>

            <div className="card text-center" style={{ padding: "1.5rem", background: "var(--bg-alt)", border: "1px dashed var(--border)" }}>
               <p className="text-sm text-muted">
                 Students will be notified and can view their results immediately after your submission.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
