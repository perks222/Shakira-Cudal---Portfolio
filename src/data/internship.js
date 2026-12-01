// Internship Learning content (/internship).
export const internship = {
  role: 'IT & Software Quality Assurance Intern',
  company: 'Designblue Philippines Inc.',
  companyUrl: 'https://designbluemanila.com/',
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
// `logo`: transparent PNG in public/images/logos/. `logoShape: 'square'` gives round/square badges more height.
// `screenshots`: add images saved in public/images/internship/, e.g.
//   { src: '/images/internship/mcia-1.png', caption: 'Content uploaded to the MCIA CMS' }
export const clients = [
  {
    name: 'Alson Power Group',
    logo: '/images/logos/alsons-power-group.png',
    areas: ['docs', 'frontend', 'cms', 'performance'],
    industry: 'Energy',
    tasks: [
      'Conducted CMS testing and quality assurance (QA) across mobile and desktop platforms.',
      'Attended CMS training, prepared the CMS manual, and performed website performance testing.',
    ],
    screenshots: [],
  },
  {
    name: 'Inlife Benefits',
    logo: '/images/logos/inlife-benefits.png',
    areas: ['frontend', 'performance'],
    industry: 'Insurance',
    tasks: [
      'Conducted website quality assurance (QA) across mobile and desktop platforms.',
      'Performed website performance testing to assess functionality and overall performance.',
    ],
    screenshots: [],
  },
  {
    name: 'BlueFunnels System by Designblue',
    logo: '/images/logos/bluefunnel-systems.png',
    areas: ['frontend'],
    industry: 'Marketing',
    tasks: [
      'Conducted front-end quality assurance (QA) across mobile and desktop platforms.',
      'Identified and documented website issues to support necessary revisions and improvements.',
    ],
    screenshots: [],
  },
  {
    name: 'Shopwise',
    logo: '/images/logos/shopwise.png',
    logoShape: 'square',
    areas: ['performance'],
    industry: 'Retail',
    tasks: [
      'Conducted website performance testing to evaluate loading speed and overall performance.',
      'Assessed website functionality and performance to identify potential issues.',
    ],
    screenshots: [],
  },
  {
    name: "St. Luke's Medical Center",
    logo: '/images/logos/st-lukes.png',
    areas: ['frontend'],
    industry: 'Healthcare',
    tasks: [
      'Conducted front-end quality assurance (QA) across mobile and desktop platforms.',
      'Verified website functionality and layout consistency across different screen sizes.',
    ],
    screenshots: [],
  },
  {
    name: 'Mactan-Cebu International Airport',
    logo: '/images/logos/mactan-cebu-airport.png',
    areas: ['cms', 'frontend'],
    industry: 'Aviation',
    tasks: [
      'Uploaded and managed website content through the Content Management System (CMS).',
      'Conducted front-end quality assurance (QA) to verify content accuracy and website functionality.',
    ],
    screenshots: [],
  },
  {
    name: 'RCBC Credit',
    logo: '/images/logos/rcbc-credit.png',
    areas: ['cms', 'frontend'],
    industry: 'Finance',
    tasks: [
      'Conducted quality assurance (QA) testing of the Content Management System (CMS).',
      'Performed additional front-end QA reviews to verify fixes and ensure consistency.',
    ],
    screenshots: [],
  },
  {
    name: 'Mediatrix Homes',
    logo: '/images/logos/mediatrix-homes.png',
    logoShape: 'square',
    areas: ['frontend', 'docs'],
    industry: 'Real Estate',
    tasks: [
      'Conducted front-end quality assurance (QA) testing.',
      'Refined and updated the CMS manual to improve documentation clarity and accuracy.',
    ],
    screenshots: [],
  },
  {
    name: 'Aboitiz Land',
    logo: '/images/logos/aboitiz-land.png',
    areas: ['frontend'],
    industry: 'Real Estate',
    tasks: [
      'Conducted front-end quality assurance (QA) across mobile and desktop platforms.',
      'Verified website responsiveness, layout consistency, and functionality across devices.',
    ],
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
