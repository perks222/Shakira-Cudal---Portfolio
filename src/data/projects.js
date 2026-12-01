// Exemplary Academic Work (/academic-work).
// `live`: deployed URL. When set, the page links to the website instead of GitHub.
// `image`: add a screenshot path from public/images/projects/.
export const projects = [
  {
    title: 'CampusCare',
    subtitle: 'Web-Based Clinic Management System',
    year: '2026',
    type: 'Group',
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    points: [
      'Co-developed a full-stack clinic management system, collaborating with stakeholders to deliver secure healthcare management solutions.',
      'Worked in an Agile environment, using GitHub for version control and Notion for documentation and team collaboration across the SDLC.',
      'Gathered and analyzed requirements, documented functional requirements and user workflows, and ran functional testing to validate the system against them.',
    ],
    repo: 'https://github.com/shakiracudal/ISPROJ2-CAMPUSCARE',
    live: 'https://campus-care.community/',
    image: '/images/projects/campuscare.jpg',
  },
  {
    title: 'SQL Buddy',
    subtitle: 'Browser-Based SQL Practice Platform',
    year: '2026',
    type: 'Individual',
    stack: ['React', 'Vite', 'sql.js (WebAssembly)', 'Playwright', 'GitHub Actions'],
    points: [
      'Runs a real SQLite database entirely in the browser, with no server, backend, or installation.',
      'Designed a relational school database schema and built 12 exercises across four levels: Basics, Aggregates, Joins, and Subqueries.',
      'Built an automated answer checker that compares results against expected output, validated with a Playwright end-to-end suite in CI.',
    ],
    repo: 'https://github.com/perks222/SQL-Playground',
    live: 'https://thesqlbuddy.vercel.app/',
    image: '/images/projects/sql-buddy.jpg',
  },
  {
    title: 'BugScribe',
    subtitle: 'Personal QA Workspace',
    year: '2026',
    type: 'Individual',
    stack: ['React', 'Vite', 'IndexedDB (Dexie)', 'Vitest', 'Playwright', 'axe-core'],
    points: [
      'Brings bug reporting, test case management, Kanban tasks, deadlines, and notes into one place: a failed test becomes a bug, the bug becomes a retest task, and its deadline shows on the calendar.',
      'Guided bug report form with real-time quality scoring and a severity suggestion wizard, producing reports ready for Jira, GitHub, Trello, or Slack.',
      'Local-first with export/import backup, validated with unit, end-to-end, accessibility, and visual regression tests in CI.',
    ],
    repo: 'https://github.com/perks222/Bugwise',
    live: 'https://learnbugscribe.vercel.app/',
    image: '/images/projects/bugscribe.jpg',
  },
  {
    title: 'Kwentahan',
    subtitle: 'Group Expense Splitter',
    year: '2026',
    type: 'Individual',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest', 'Playwright'],
    points: [
      'Log who paid and who joined each expense, and the app works out exactly who owes whom.',
      'Settlement logic nets many shared expenses down to the fewest payments, so groups no longer track debts by hand.',
      'Built and deployed on Vercel with a focus on simple, mobile-friendly expense entry, with data saved on the device and no sign-up.',
    ],
    repo: 'https://github.com/perks222/Bill-Split',
    live: 'https://kwentahan.vercel.app/',
    image: '/images/projects/kwentahan.jpg',
  },
]
