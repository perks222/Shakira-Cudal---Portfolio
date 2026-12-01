// Experiential Learning (/experiential).
// `photos`: add images saved in public/images/experiential/, e.g.
//   { src: '/images/experiential/ad-astra-team.jpg', caption: 'The Ad Astra team, 2025' }
export const experiences = [
  {
    id: 'ad-astra',
    name: 'Ad Astra',
    kind: 'Student organization',
    context: 'Yearbook publication, De La Salle-College of Saint Benilde',
    period: '2023 – 2026',
    link: { label: 'Visit Ad Astra on Facebook', url: 'https://www.facebook.com/theadastra/' },
    roles: [
      {
        title: 'Managing Editor',
        period: '2025 – 2026',
        points: [
          'Directed collaboration across the Managing, Customer Support and Web Development teams to deliver yearbook initiatives on schedule.',
          'Managed project documentation, deliverables and team communication through Google Workspace, improving visibility across editorial, creative and technical teams.',
          'Partnered with Customer Support and Web Development to communicate user requirements and support the delivery of digital yearbook services.',
        ],
      },
      {
        title: 'Managing Staffer',
        period: '2023 – 2025',
        points: ['Joined the Managing team in my first year and supported yearbook production and coordination.'],
      },
    ],
    learned:
      'Ad Astra was where I learned to work with people who think differently from me. Starting as a staffer showed me how the work gets done; leading as Managing Editor taught me how to connect editors, customer support and web developers so that everyone moves toward the same deadline.',
    photos: [],
  },
  {
    id: 'kalinga',
    name: 'Kalinga Outreach Program',
    kind: 'Volunteer work',
    context: 'Community outreach',
    period: null,
    roles: [],
    description: 'Took part in the Kalinga Outreach Program as a volunteer, spending time with and serving the community.',
    learned:
      'Outreach taught me empathy. Listening to people whose lives were different from mine made me slower to judge and more patient, and it made me a better teammate. In QA, it reminds me that behind every website is a real person who just needs it to work.',
    photos: [],
  },
]
