// Internship Learning content (/internship).
export const internship = {
  role: 'IT & Software Quality Assurance Intern',
  company: 'Designblue Philippines Inc.',
  period: 'Aug 2026 – Nov 2026',
}

// Types of work done during the internship. Each client lists the areas it involved.
export const workAreas = [
  {
    id: 'frontend',
    title: 'Front-end QA',
    text: 'Manual functional, UI and responsive testing on desktop and mobile, reporting defects for developers to fix before release.',
  },
  {
    id: 'cms',
    title: 'CMS testing & content',
    text: 'Checking that content management systems work as expected, uploading and validating content, and retesting fixes.',
  },
  {
    id: 'performance',
    title: 'Performance testing',
    text: 'Measuring how fast pages load and flagging what slows them down, so the team could optimize.',
  },
  {
    id: 'docs',
    title: 'Documentation',
    text: 'Writing and polishing CMS user manuals and QA test reports for a smooth client handoff.',
  },
]

// One entry per client website handled during the internship.
// `screenshots`: add images saved in public/images/internship/, e.g.
//   { src: '/images/internship/mcia-1.png', caption: 'Content uploaded to the MCIA CMS' }
export const clients = [
  {
    name: 'Alson Power Group',
    areas: ['docs', 'frontend', 'cms', 'performance'],
    industry: 'Energy',
    tasks: [
      'Wrote the CMS user manual',
      'Front-end QA on mobile and desktop',
      'Attended CMS training',
      'Website performance testing',
    ],
    screenshots: [],
  },
  {
    name: 'Inlife Benefits',
    areas: ['frontend', 'performance'],
    industry: 'Insurance',
    tasks: ['Front-end QA on mobile and desktop', 'Website performance testing'],
    screenshots: [],
  },
  {
    name: 'BluFunnels by Designblue',
    areas: ['frontend'],
    industry: 'Marketing',
    tasks: ['Front-end QA on mobile and desktop'],
    screenshots: [],
  },
  {
    name: 'Shopwise',
    areas: ['performance'],
    industry: 'Retail',
    tasks: ['Website performance testing'],
    screenshots: [],
  },
  {
    name: "St. Luke's Medical Center",
    areas: ['frontend'],
    industry: 'Healthcare',
    tasks: ['Front-end QA on mobile and desktop'],
    screenshots: [],
  },
  {
    name: 'Mactan-Cebu International Airport',
    areas: ['cms', 'frontend'],
    industry: 'Aviation',
    tasks: ['Uploaded content to the CMS', 'Front-end QA'],
    screenshots: [],
  },
  {
    name: 'RCBC Credit',
    areas: ['cms', 'frontend'],
    industry: 'Finance',
    tasks: ['CMS testing', 'Double-checked front-end QA (retesting)'],
    screenshots: [],
  },
  {
    name: 'Mediatrix Homes',
    areas: ['frontend', 'docs'],
    industry: 'Real Estate',
    tasks: ['Front-end QA', 'Polished the CMS user manual'],
    screenshots: [],
  },
  {
    name: 'Aboitiz Land',
    areas: ['frontend'],
    industry: 'Real Estate',
    tasks: ['Front-end QA on mobile and desktop'],
    screenshots: [],
  },
]

// Sample QA reports. Swap `url` for '/docs/<file>.pdf' once PDFs are in public/docs/.
export const qaReports = [
  {
    title: 'Alson Power Group QA Internal Testing',
    client: 'Alson Power Group',
    url: 'https://docs.google.com/document/d/10PDRjUYBe7m7MC6KorxeAs9Jvy-O0zgPNgtbeEQIM4M/edit?usp=sharing',
  },
  {
    title: 'MCIA QA Internal Testing',
    client: 'Mactan-Cebu International Airport',
    url: 'https://docs.google.com/document/d/1EYh7QjvYzQMDsSC6s2A4dIMb3Eqtv56QaW0-AJdyLMg/edit?usp=sharing',
  },
  {
    title: 'RCBC Credit QA Internal Testing',
    client: 'RCBC Credit',
    url: 'https://docs.google.com/document/d/1RLmkt9yY-lZTg2CCAJTy8yJ9DmaayjJ4lCteLSJplOY/edit?usp=sharing',
  },
  {
    title: 'Mediatrix QA Internal Testing',
    client: 'Mediatrix Homes',
    url: 'https://docs.google.com/document/d/1IG80vBmibGWPmGDyscyHR0bnYbzKuDAxM9sMuPnb3vQ/edit?usp=sharing',
  },
]
