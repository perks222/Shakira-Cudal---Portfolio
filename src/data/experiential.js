// Experiential Learning (/experiential).
// `photos`: add images saved in public/images/experiential/, e.g.
//   { src: '/images/experiential/photo.jpg', alt: 'What the photo shows', width: 1600, height: 1066 }
//   Add `caption` to show text under the photo.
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
    photos: [{ src: '/images/experiential/ad-astra-team.jpg', alt: 'The Ad Astra team posing together on stage', width: 1600, height: 1066 }],
  },
  {
    id: 'kalinga',
    name: 'Kalinga SPU Outreach Program',
    kind: 'Volunteer work',
    context: 'Community outreach',
    period: null,
    roles: [],
    description:
      'The Student Publications Unit (SPU) Kalinga Outreach Program is a project initiated by SPU and its student-journalists to impart basic knowledge in basic journalism skills and practices to the young students of the Magsilay community in the Kalinga Province through seminars and workshops. These range from News Writing, Sports Writing, Feature Writing, Editorial Writing, to other forms indulged in the publications such as Marketing, Art and Design, and Layout.',
    learned:
      'Outreach taught me empathy. Listening to people whose lives were different from mine made me slower to judge and more patient, and it made me a better teammate. In QA, it reminds me that behind every website is a real person who just needs it to work.',
    photos: [{ src: '/images/experiential/kalinga-outreach.jpg', alt: 'Students of Magsilay Elementary School holding school bags and supplies from the outreach', width: 1400, height: 1050 }],
  },
]
