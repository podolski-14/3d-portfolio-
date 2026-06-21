export const identity = {
  name: 'Youness Benabbou',
  title: 'Full Stack Developer',
  stack: ['React', 'Laravel', 'TailwindCSS', 'Sanctum API', 'MySQL'],
  location: 'Taza, Morocco — Remote OK',
  github: 'https://github.com/youness-benabbou',
  githubLabel: 'github.com/youness-benabbou',
  email: 'youness@email.com',
}

export const colors = {
  primary: '#7F77DD',
  teal: '#1D9E75',
  coral: '#D85A30',
  pink: '#D4537E',
  bg: '#0A0A0F',
  surface: '#12121A',
}

export const projects = [
  {
    name: 'SRMSTAGE',
    tagline: 'Intern management system',
    tags: ['Laravel', 'React', 'Sanctum', 'PDF'],
    description:
      'Internship management platform built for SRM-FM Direction Taza. Role-based authentication (Admin / Encadrant / Stagiaire), document workflows, and PDF export of internship reports.',
    accent: '#7F77DD',
    link: 'https://github.com/youness-benabbou',
  },
  {
    name: 'Darkom Taza',
    tagline: 'Real estate rental platform',
    tags: ['React', 'Laravel', 'MySQL'],
    description:
      'A real estate rental platform built for Taza city. Property listings with search and filters, owner & tenant management, and secure messaging.',
    accent: '#1D9E75',
    link: 'https://github.com/youness-benabbou',
  },
  {
    name: 'Portfolio',
    tagline: 'This 3D portfolio',
    tags: ['React', 'Three.js', 'Vite'],
    description:
      'The portfolio you are currently exploring — built with React Three Fiber, Drei, React Spring and Tailwind to showcase work in a fully 3D scene.',
    accent: '#D85A30',
    link: 'https://github.com/youness-benabbou',
  },
]

export const skills = [
  { name: 'React',       level: 90, group: 'frontend' },
  { name: 'TailwindCSS', level: 88, group: 'frontend' },
  { name: 'Laravel',     level: 85, group: 'backend' },
  { name: 'Sanctum API', level: 85, group: 'backend' },
  { name: 'Java',        level: 70, group: 'language' },
  { name: 'Python',      level: 65, group: 'language' },
  { name: 'MySQL',       level: 80, group: 'database' },
  { name: 'MongoDB',     level: 70, group: 'database' },
  { name: 'Git',         level: 90, group: 'tools' },
]

// Single source of truth for skill-group colors. Used by both the
// 3D scene (SkillSpheres) and the mobile fallback (MobileLayout).
export const skillGroupColor = {
  frontend: colors.primary, // purple
  backend:  colors.teal,    // teal
  language: colors.teal,    // languages share the backend teal
  database: colors.coral,   // coral
  tools:    colors.coral,   // tools share the database coral
}

export const timeline = [
  { year: '2023', title: 'Started web development journey', detail: 'Began learning HTML, CSS, JavaScript & PHP.' },
  { year: '2024', title: 'BTS Développement Web', detail: 'Lycée Technique Taza.' },
  { year: '2025', title: 'Internship at SRM-FM Direction Taza', detail: 'Built SRMSTAGE intern management system.' },
  { year: '2025', title: 'PFE Darkom Taza', detail: 'Full stack real estate platform.' },
  { year: '2025', title: 'Open to work', detail: 'CDI / Freelance / Remote.' },
]

export const sections = ['hero', 'projects', 'skills', 'timeline', 'contact']
