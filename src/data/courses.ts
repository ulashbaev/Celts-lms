export interface LessonPart {
  type: 'introduction' | 'video' | 'material' | 'reading' | 'listening' | 'quiz' | 'assessment';
  title: string;
  content?: string;
  videoUrl?: string;
  audioUrl?: string;
  duration?: string; // e.g. "15 mins"
  questions?: Array<{
    id: string;
    question: string;
    options?: string[];
    answer: string | string[];
    type: 'multiple-choice' | 'single-choice' | 'gap-fill' | 'true-false';
  }>;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  parts: LessonPart[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: string;
  modules: Module[];
  tags: string[];
  featured: boolean;
}

const LESSON_1_FULL: Lesson = {
  id: 'm1-l1',
  title: 'Lesson 1: Mastering Academic Writing & Critical Reading',
  description: 'A comprehensive entry into Band 8.0+ strategies for the Academic module.',
  parts: [
    {
      type: 'introduction',
      title: 'Welcome to your IELTS Journey',
      content: 'In this high-intensity introductory lesson, we will break down the core pillars of the IELTS Academic exam. You will learn how to approach complex reading passages and structure a band-9 essay from scratch.',
      duration: '15 mins'
    },
    {
      type: 'video',
      title: 'Band 8+ Writing Secrets',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      content: 'Watch this masterclass on the "Four Pillars of Writing" - Task Response, Coherence, Lexical Resource, and Grammatical Range.'
    },
    {
      type: 'material',
      title: 'Reading Passage: The Psychology of Learning',
      content: 'Learning is not a passive receipt of information but an active construction of meaning. Recent neurological studies suggest that the "synaptic plasticity" of the brain is most active when students engage in multi-modal learning environments...'
    },
    {
      type: 'reading',
      title: 'Reading Task: Critical Understanding',
      questions: [
        { id: 'r1', type: 'gap-fill', question: 'Neurological studies focus on brain ______ during learning.', answer: 'plasticity' },
        { id: 'r2', type: 'gap-fill', question: 'Students should engage in ______ environments for best results.', answer: 'multi-modal' }
      ]
    },
    {
      type: 'listening',
      title: 'Listening Task: Campus Library Orientation',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      questions: [
        { id: 'l1', type: 'true-false', question: 'The library is open 24 hours a day during exams.', answer: 'true' },
        { id: 'l2', type: 'single-choice', question: 'Where is the rare book collection located?', options: ['Level 1', 'Level 2', 'Basement'], answer: 'Basement' }
      ]
    },
    {
      type: 'quiz',
      title: 'Academic Vocabulary Check',
      questions: [
        { id: 'q1', type: 'multiple-choice', question: 'Which of the following are synonyms for "significant"?', options: ['Substantial', 'Minor', 'Considerable', 'Trivial'], answer: ['Substantial', 'Considerable'] }
      ]
    },
    {
      type: 'assessment',
      title: 'Practice Assessment: Writing Task 2',
      content: 'Some people believe that traditional classrooms will eventually be replaced by online learning. To what extent do you agree or disagree? Write at least 250 words.'
    }
  ]
};

// Helper to generate realistic IELTS lesson data for other lessons
const generateLesson = (modIndex: number, lesIndex: number): Lesson => {
  // If it's the very first lesson, return the full hardcoded one
  if (modIndex === 0 && lesIndex === 0) return LESSON_1_FULL;

  const parts: LessonPart[] = [
    {
      type: 'introduction',
      title: 'Lesson Introduction',
      content: `In this lesson, you will learn the core strategies for Module ${modIndex + 1}, Lesson ${lesIndex + 1}.`,
      duration: '10 mins'
    },
    {
      type: 'video',
      title: 'Expert Strategy Video',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      content: 'Watch this video to understand common pitfalls.'
    }
  ];

  if (lesIndex % 2 === 0) {
    parts.push({
      type: 'reading',
      title: 'Reading Task',
      questions: [{ id: 'q1', type: 'gap-fill', question: 'The ______ of study is important.', answer: 'method' }]
    });
  } else {
    parts.push({
      type: 'listening',
      title: 'Listening Practice',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      questions: [{ id: 'l1', type: 'single-choice', question: 'Who is speaking?', options: ['Teacher', 'Student', 'Doctor'], answer: 'Teacher' }]
    });
  }

  return {
    id: `m${modIndex + 1}-l${lesIndex + 1}`,
    title: `Lesson ${lesIndex + 1}: Topic Mastery`,
    description: `Deep dive into advanced techniques for Module ${modIndex + 1}.`,
    parts
  };
};

const generateModules = (): Module[] => {
  return Array.from({ length: 10 }, (_, mIndex) => ({
    id: `m${mIndex + 1}`,
    title: `Module ${mIndex + 1}: ${['Grammar', 'Vocabulary', 'Reading Skills', 'Listening Precision', 'Writing Task 1', 'Writing Task 2', 'Speaking Part 1', 'Speaking Part 2', 'Full Mock Test', 'Final Review'][mIndex]}`,
    lessons: Array.from({ length: 12 }, (_, lIndex) => generateLesson(mIndex, lIndex))
  }));
};

export const COURSES: Course[] = [
  {
    id: 'ielts-masterclass',
    title: 'Complete IELTS Academic Masterclass',
    description: 'The definitive guide to scoring Band 8.0+. Includes AI-driven assessments and 1:1 teacher feedback.',
    price: '$199',
    modules: generateModules(),
    tags: ['Academic', 'Full Course', 'AI Feedback'],
    featured: true
  },
  {
    id: 'ielts-general',
    title: 'General Training Intensive',
    description: 'Focused preparation for the IELTS General Training module for immigration and work.',
    price: '$149',
    modules: generateModules().slice(0, 5),
    tags: ['General', 'Intensive'],
    featured: false
  }
];
