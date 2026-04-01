export interface AssessmentSubmission {
  id: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  lessonId: string;
  lessonTitle: string;
  status: 'pending' | 'graded';
  submittedText: string;
  aiAnalysis: {
    plagiarismScore: number;
    coherenceScore: number;
    wordCount: number;
    keyFlags: string[];
  };
  date: string;
  scores?: {
    taskResponse: number;
    coherenceCohesion: number;
    lexicalResource: number;
    grammaticalRange: number;
    overall: number;
  };
  teacherFeedback?: string;
}

export const SUBMISSIONS: AssessmentSubmission[] = [
  {
    id: 'sub-001',
    studentName: 'Alijon Sobirov',
    courseId: 'ielts-masterclass',
    courseTitle: 'Complete IELTS Academic Masterclass',
    moduleId: 'm1',
    moduleTitle: 'Module 1: Grammar & Writing Task 1',
    lessonId: 'm1-l1',
    lessonTitle: 'Lesson 1: Mastering Academic Writing',
    status: 'pending',
    date: '2026-03-31T14:20:00Z',
    submittedText: `The debate over whether traditional classrooms will eventually be replaced by online learning is a significant one in the modern educational landscape. In my opinion, while online learning offers undeniable convenience and accessibility, it is unlikely to completely replace the traditional classroom experience due to the irreplaceable value of face-to-face interaction and social development.

Firstly, online learning platforms provide a level of flexibility that traditional institutions cannot match. Students can access materials at any time and from anywhere, which is particularly beneficial for those with work commitments or living in remote areas. For instance, platforms like IELTS Pro allow learners to study at their own pace, using AI-driven feedback to improve their skills without the need for a physical presence.

However, the traditional classroom offers a social environment that is crucial for a student's holistic development. Interaction with peers and teachers in real-time fosters communication skills, teamwork, and critical thinking. These are soft skills that are difficult to cultivate in an isolated online setting. Furthermore, the physical presence of an instructor can provide immediate clarification and motivation, which can be lacking in a digital environment.

In conclusion, while online learning is a powerful tool that enhances educational opportunities, it should be seen as a complement to rather than a replacement for traditional education. The social and interactive benefits of the classroom remain essential for a complete educational experience.`,
    aiAnalysis: {
      plagiarismScore: 0,
      coherenceScore: 85,
      wordCount: 248,
      keyFlags: ['Good Structure', 'Clear Thesis Statement', 'Appropriate Vocabulary']
    }
  },
  {
    id: 'sub-002',
    studentName: 'Madina Akhmedova',
    courseId: 'ielts-masterclass',
    courseTitle: 'Complete IELTS Academic Masterclass',
    moduleId: 'm1',
    moduleTitle: 'Module 1: Grammar & Writing Task 1',
    lessonId: 'm1-l1',
    lessonTitle: 'Lesson 1: Mastering Academic Writing',
    status: 'graded',
    date: '2026-03-29T10:15:00Z',
    submittedText: `In the contemporary era, the transformation of education through technology is undeniable. Some argue that online learning will one day supersede the traditional classroom. I partially agree with this view, as online learning offers great efficiency, but the role of a physical teacher remains vital for mentorship.

Online education has revolutionized how we acquire knowledge. The ability to revisit lectures and use interactive tools allows for a more personalized learning experience. For example, students can focus more on their weak areas, such as specific grammar points or listening exercises, which is often difficult in a large classroom setting.

On the other hand, the mentorship provided by a teacher is more than just delivering content. A teacher understands the emotional and psychological state of their students, offering encouragement and guidance that an algorithm cannot. This human connection is the foundation of effective learning.

In summary, online learning is definitely the future of information delivery, but the traditional classroom will persist as a space for human mentorship and social growth.`,
    aiAnalysis: {
      plagiarismScore: 3,
      coherenceScore: 78,
      wordCount: 195,
      keyFlags: ['Needs more development', 'Strong conclusion']
    },
    scores: {
      taskResponse: 7.0,
      coherenceCohesion: 7.5,
      lexicalResource: 7.0,
      grammaticalRange: 7.5,
      overall: 7.5
    },
    teacherFeedback: 'Good effort, Madina. Your essay is well-structured, but you need to expand more on your body paragraphs to meet the word count requirement for a higher band score.'
  },
  {
    id: 'sub-003',
    studentName: 'Otabek Rustamov',
    courseId: 'ielts-masterclass',
    courseTitle: 'Complete IELTS Academic Masterclass',
    moduleId: 'm1',
    moduleTitle: 'Module 1: Grammar & Writing Task 1',
    lessonId: 'm1-l1',
    lessonTitle: 'Lesson 1: Mastering Academic Writing',
    status: 'pending',
    date: '2026-03-31T16:45:00Z',
    submittedText: `The rise of the internet has changed many things including school. Many people think that in the future everyone will study online and schools will close. I don't think this is a good idea. 

Studying at home is good because you don't have to travel. This saves time and money. Also, you can study when you want. But it is very lonely. You don't have friends to talk to or play with. This is not good for children.

Also, teachers help you when you are confused. On the computer, it is hard to ask questions. Sometimes the internet is slow and you can't see the lesson.

So, I think we should have both. Some online study and some school study. This is the best way for everyone.`,
    aiAnalysis: {
      plagiarismScore: 0,
      coherenceScore: 60,
      wordCount: 142,
      keyFlags: ['Limited Vocabulary', 'Word count too low', 'Simple sentence structures']
    }
  }
];
