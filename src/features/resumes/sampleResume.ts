import type { ResumeContent } from './types';

export const SAMPLE_RESUME_TITLE = 'Frontend Internship';

export const SAMPLE_RESUME_CONTENT: ResumeContent = {
  personalInfo: {
    fullName: 'Maya Nair',
    contactEmail: 'maya.nair.demo@example.edu',
    phone: '+1 (555) 014-8821',
    location: 'Bengaluru, IN',
    portfolioUrl: 'https://github.com/maya-nair-demo',
  },
  summary:
    'First-year Computer Science undergraduate building accessible web interfaces with React and TypeScript. Focused on clean layout, structured problem solving, and collaborative student projects.',
  education: [
    {
      id: 'sample-edu-1',
      institution: 'National Institute of Engineering',
      degree: 'B.Tech in Computer Science and Engineering',
      graduationYear: 'Expected 2029',
    },
  ],
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML & CSS', 'Git', 'SQL'],
  projects: [
    {
      id: 'sample-proj-1',
      name: 'Campus Study Finder',
      description:
        'Built a searchable directory of quiet study spaces with keyboard-accessible filters and mobile-friendly cards for first-year students.',
      url: 'https://github.com/maya-nair-demo/campus-study-finder',
    },
    {
      id: 'sample-proj-2',
      name: 'Lab Attendance Tracker',
      description:
        'Created a lightweight course checklist that exports weekly lab summaries to printable reports and validates form inputs cleanly.',
      url: '',
    },
  ],
};
