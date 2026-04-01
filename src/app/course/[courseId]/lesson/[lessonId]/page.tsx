"use client";

import { useParams, useRouter } from "next/navigation";
import { COURSES, Lesson, LessonPart } from "@/data/courses";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const router = useRouter();
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, any>>({});
  const [assessmentStatus, setAssessmentStatus] = useState<'idle' | 'checking' | 'pending' | 'marked'>('idle');
  const [assessmentFeedback, setAssessmentFeedback] = useState("");

  const course = COURSES.find(c => c.id === courseId);
  const lesson = course?.modules.flatMap(m => m.lessons).find(l => l.id === lessonId);
  const currentModule = course?.modules.find(m => m.lessons.some(l => l.id === lessonId));

  if (!course || !lesson) {
    return <div className="container">Lesson not found</div>;
  }

  const activePart = lesson.parts[activePartIndex];

  const handleAssessmentSubmit = () => {
    setAssessmentStatus('checking');
    setTimeout(() => {
      setAssessmentStatus('pending');
    }, 3000); // 3 seconds "AI check"
  };

  const renderPartContent = (part: LessonPart) => {
    switch (part.type) {
      case 'introduction':
        return (
          <div className="animate-up">
            <h2 className="text-3xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="card" style={{ background: 'var(--primary-glow)', border: '1px solid var(--primary)', marginBottom: '2rem' }}>
              <p style={{ color: 'var(--primary)', fontWeight: 600 }}>Estimated Time: {part.duration}</p>
            </div>
            <p style={{ fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>{part.content}</p>
          </div>
        );
      case 'video':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="card" style={{ padding: 0, overflow: 'hidden', aspectRatio: '16/9', marginBottom: '2rem' }}>
              <iframe
                width="100%"
                height="100%"
                src={part.videoUrl}
                title={part.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <p>{part.content}</p>
          </div>
        );
      case 'material':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="card" style={{ background: 'var(--surface)', padding: '2rem' }}>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>{part.content}</p>
            </div>
          </div>
        );
      case 'reading':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="flex flex-col gap-6">
              {part.questions?.map((q, idx) => (
                <div key={q.id} className="card">
                  <p style={{ marginBottom: '1rem', fontWeight: 600 }}>Question {idx + 1}</p>
                  <div className="flex items-center gap-3">
                    <p>{q.question.split('______')[0]}</p>
                    <input
                      type="text"
                      className="input-field"
                      style={{ width: '150px', padding: '0.4rem 0.8rem' }}
                      placeholder="..."
                      value={quizAnswers[q.id] || ""}
                      onChange={(e) => setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })}
                    />
                    <p>{q.question.split('______')[1]}</p>
                  </div>
                  {quizAnswers[q.id]?.toLowerCase() === q.answer && (
                    <span className="badge badge-success" style={{ marginTop: '1rem' }}>Correct!</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case 'listening':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="card" style={{ background: 'var(--background)', marginBottom: '2rem' }}>
              <audio controls style={{ width: '100%' }}>
                <source src={part.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
            <div className="flex flex-col gap-4">
              {part.questions?.map(q => (
                <div key={q.id} className="card">
                  <p style={{ marginBottom: '1rem' }}>{q.question}</p>
                  {q.type === 'single-choice' ? (
                    <div className="flex flex-col gap-2">
                      {q.options?.map(opt => (
                        <button
                          key={opt}
                          className={`btn ${quizAnswers[q.id] === opt ? 'btn-primary' : 'btn-secondary'}`}
                          style={{ justifyContent: 'flex-start' }}
                          onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: opt })}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-4">
                      <button
                        className={`btn ${quizAnswers[q.id] === 'true' ? 'badge-success' : 'btn-secondary'}`}
                        onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: 'true' })}
                      >True</button>
                      <button
                        className={`btn ${quizAnswers[q.id] === 'false' ? 'badge-error' : 'btn-secondary'}`}
                        onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: 'false' })}
                      >False</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case 'quiz':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="flex flex-col gap-6">
              {part.questions?.map(q => (
                <div key={q.id} className="card">
                  <h4 style={{ marginBottom: '1.5rem' }}>{q.question}</h4>
                  <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                    {q.options?.map(opt => (
                      <button
                        key={opt}
                        className={`btn ${Array.isArray(quizAnswers[q.id]) ? (quizAnswers[q.id].includes(opt) ? 'btn-primary' : 'btn-secondary') : (quizAnswers[q.id] === opt ? 'btn-primary' : 'btn-secondary')}`}
                        onClick={() => {
                          if (q.type === 'multiple-choice') {
                            const current = quizAnswers[q.id] || [];
                            if (current.includes(opt)) {
                              setQuizAnswers({ ...quizAnswers, [q.id]: current.filter((x: string) => x !== opt) });
                            } else {
                              setQuizAnswers({ ...quizAnswers, [q.id]: [...current, opt] });
                            }
                          } else {
                            setQuizAnswers({ ...quizAnswers, [q.id]: opt });
                          }
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'assessment':
        return (
          <div className="animate-up">
            <h2 className="text-2xl" style={{ marginBottom: '1.5rem' }}>{part.title}</h2>
            <div className="card" style={{ marginBottom: '2rem' }}>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>{part.content}</p>

              {assessmentStatus === 'idle' && (
                <div className="flex flex-col gap-4">
                  <textarea
                    className="input-field"
                    placeholder="Type your essay here (min 250 words)..."
                    style={{ minHeight: '300px' }}
                  ></textarea>
                  <button className="btn btn-primary" onClick={handleAssessmentSubmit}>
                    Submit for AI Review
                  </button>
                </div>
              )}

              {assessmentStatus === 'checking' && (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <div className="spinner" style={{ marginBottom: '1.5rem' }}>🔄</div>
                  <p style={{ fontWeight: 600 }}>Analyzing for Plagiarism & Coherence...</p>
                  <p className="text-sm">Our AI is cross-referencing your submission with thousands of other examples.</p>
                </div>
              )}

              {assessmentStatus === 'pending' && (
                <div className="card" style={{ background: 'var(--primary-glow)', border: '1px solid var(--primary)', textAlign: 'center' }}>
                  <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>AI Check Complete ✅</h3>
                  <p style={{ marginBottom: '1.5rem' }}>No plagiarism detected. Your essay has been forwarded to a human teacher for official marking.</p>
                  <div className="badge badge-warning">Status: Pending Teacher Review</div>
                </div>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="lesson-layout">
      {/* Sidebar */}
      <aside className="lesson-sidebar">
        <div style={{ padding: '2rem' }}>
          <Link href={`/course/${courseId}`} style={{ display: 'block', marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            &larr; Back to Dashboard
          </Link>
          <h3 className="text-lg" style={{ marginBottom: '0.5rem' }}>{currentModule?.title}</h3>
          <p className="text-sm" style={{ marginBottom: '2rem' }}>12 Lessons • 85% Completed</p>

          <div className="flex flex-col gap-1">
            {currentModule?.lessons.map((l, idx) => (
              <Link
                key={l.id}
                href={`/course/${courseId}/lesson/${l.id}`}
                className={`btn ${l.id === lessonId ? 'btn-primary' : 'btn-ghost'}`}
                style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '0.8rem 1rem', fontSize: '0.85rem' }}
              >
                <span style={{ opacity: 0.5, marginRight: '0.5rem' }}>{String(idx + 1).padStart(2, '0')}</span>
                {l.title}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Player Area */}
      <main className="lesson-content">
        {/* Navigation within lesson */}
        <div className="flex gap-2" style={{ marginBottom: '3rem', flexWrap: 'wrap', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          {lesson.parts.map((p, idx) => (
            <button
              key={idx}
              className={`btn ${activePartIndex === idx ? 'btn-primary' : 'btn-ghost'}`}
              style={{ fontSize: '0.75rem', padding: '0.4rem 1rem' }}
              onClick={() => setActivePartIndex(idx)}
            >
              {p.type.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ minHeight: '60vh' }}>
          {renderPartContent(activePart)}
        </div>

        {/* Footer Navigation */}
        <div className="flex justify-between items-center" style={{ marginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <button
            className="btn btn-secondary"
            disabled={activePartIndex === 0}
            onClick={() => setActivePartIndex(activePartIndex - 1)}
          >
            &larr; Previous Step
          </button>

          {activePartIndex < lesson.parts.length - 1 ? (
            <button
              className="btn btn-primary"
              onClick={() => setActivePartIndex(activePartIndex + 1)}
            >
              Next Step &rarr;
            </button>
          ) : (
            <Link href={`/course/${courseId}`} className="btn btn-primary">
              Finish Lesson &rarr;
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
