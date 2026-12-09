// All portfolio content lives here. Source: resume PDF + github.com/OutragedKhan916.
// Edit this file to change what the site says.

export type Link = { label: string; href: string };

export type Project = {
  kind: string;
  status: string;
  title: string;
  subtitle?: string;
  description: string;
  points?: string[];
  stack: string[];
  links?: Link[];
};

export type Role = {
  dates: string;
  title: string;
  org: string;
  points: string[];
};

const gh = 'https://github.com/OutragedKhan916';

export const site = {
  name: 'Adam Serhan',
  role: 'Computer Engineering Student',
  school: 'American University of Sharjah',

  links: {
    github: gh,
    linkedin: 'https://www.linkedin.com/in/adam-serhan',
    email: 'adam_serhan@hotmail.com',
    resume: '/Adam_Serhan_Resume.pdf',
  },

  captions: {
    left: ['Computer Engineering', 'American University of Sharjah'],
    right: ['Software Developer', 'Cybersecurity'],
  },

  projectsIntro: 'Software, security and embedded projects, plus what I’ve published on GitHub.',

  projects: [
    {
      kind: 'Computer vision · Embedded',
      status: 'Featured',
      title: 'AI-Powered Rescue Drone',
      subtitle: 'Autonomous survivor detection for disaster response',
      description: 'An autonomous drone that finds survivors in disaster scenarios using AI object detection and thermal imaging.',
      points: [
        'Real-time GPS mapping joins the detection pipeline to localize survivors.',
        'Relays survivor coordinates to rescue teams.',
      ],
      stack: ['Python', 'C++', 'Computer Vision'],
    },
    {
      kind: 'AI · Security monitoring',
      status: 'Featured',
      title: 'MSSIE',
      subtitle: 'Mashreq Social Signal Intelligence Engine',
      description: 'Detects misinformation and sentiment shifts in social data using AI-driven analysis.',
      points: ['Privacy-focused data processing pipelines handle monitoring workflows responsibly.'],
      stack: ['C++', 'JavaScript'],
    },
    {
      kind: 'Full-stack web',
      status: 'Featured',
      title: 'Custom E-Commerce Platform',
      subtitle: 'Full-stack shop with authentication and a cart',
      description: 'A full-stack web application with user authentication, a shopping cart and REST APIs for transactions.',
      points: ['Scalable backend and responsive UI for end-to-end e-commerce workflows.'],
      stack: ['Next.js', 'React', 'Node.js', 'SQL'],
    },
    {
      kind: 'Full-stack web · AUS',
      status: 'Featured',
      title: 'Department Advising Portal',
      subtitle: 'One place for academic advising',
      description: 'A web-based advising portal giving students and faculty advisors one place to manage academic advising.',
      points: ['Designed around real advising workflows, replacing manual, email-based processes.'],
      stack: ['Full-stack web'],
    },
    {
      kind: 'GitHub · TypeScript',
      status: 'Open source',
      title: 'uni-max',
      description: 'Student dashboard for to-dos, homework, courses, grades and GPA, with Google Calendar support.',
      stack: ['TypeScript'],
      links: [{ label: 'View on GitHub', href: `${gh}/uni-max` }],
    },
    {
      kind: 'GitHub · JavaScript',
      status: 'Live',
      title: 'games-hub',
      description: 'A hub of browser games, including Tic Tac Toe and a Real-or-AI quiz.',
      stack: ['JavaScript'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/games-hub/' },
        { label: 'View on GitHub', href: `${gh}/games-hub` },
      ],
    },
    {
      kind: 'GitHub · JavaScript',
      status: 'Live',
      title: 'cookie-monster-cookies',
      description: 'Responsive bakery website with Home and Order pages, built with React and Vite.',
      stack: ['JavaScript', 'React', 'Vite'],
      links: [
        { label: 'Open live site', href: 'https://cookie-monster-cookies.vercel.app' },
        { label: 'View on GitHub', href: `${gh}/cookie-monster-cookies` },
      ],
    },
    {
      kind: 'GitHub · JavaScript',
      status: 'Open source',
      title: 'agrabeh-quest',
      description: 'QR scavenger hunt: players scan hidden codes to collect treasures and fill a Genie Power bar.',
      stack: ['JavaScript'],
      links: [{ label: 'View on GitHub', href: `${gh}/agrabeh-quest` }],
    },
    {
      kind: 'GitHub · C++',
      status: 'Open source',
      title: 'sumo',
      description: 'Autonomous sumo robot kit with infrared opponent detection, edge sensing and a 3D-printed chassis.',
      stack: ['C++'],
      links: [{ label: 'View on GitHub', href: `${gh}/sumo` }],
    },
    {
      kind: 'GitHub · Python',
      status: 'Open source',
      title: 'ascii-christmas',
      description: 'A 21-second vertical Christmas reel drawn entirely in coloured ASCII characters.',
      stack: ['Python'],
      links: [{ label: 'View on GitHub', href: `${gh}/ascii-christmas` }],
    },
    {
      kind: 'GitHub · HTML',
      status: 'Open source',
      title: 'wireshark-demo',
      description: 'Wireshark demo project.',
      stack: ['HTML'],
      links: [{ label: 'View on GitHub', href: `${gh}/wireshark-demo` }],
    },
    {
      kind: 'GitHub · HTML',
      status: 'Open source',
      title: 'hack_the_ai_soc',
      description: 'Hack the AI SOC project.',
      stack: ['HTML'],
      links: [{ label: 'View on GitHub', href: `${gh}/hack_the_ai_soc` }],
    },
  ] satisfies Project[],

  experience: [
    {
      dates: 'Spring 2026 — Present',
      title: 'President & Founder',
      org: 'Internet of Things (IoT) Club · AUS',
      points: [
        'Founded and lead a student club for embedded systems and hands-on engineering, now an active hardware-learning hub on campus.',
        'Design and run workshops on Arduino, ESP32 and sensor-based systems, mentoring students from concept to working demo.',
      ],
    },
    {
      dates: 'Spring 2026 — Present',
      title: 'Activities Coordinator',
      org: 'Society of Cybersecurity · AUS',
      points: [
        'Coordinate workshops on ethical hacking, networking fundamentals and core cybersecurity concepts.',
        'Support planning and execution of technical events, driving student engagement and turnout.',
      ],
    },
  ] satisfies Role[],

  about: {
    headline: 'Computer engineering student building secure software, embedded systems and AI-driven tools.',
    body: [
      'I’m Adam Serhan, a second-year Computer Engineering student at the American University of Sharjah with a 3.70 CGPA. My work spans full-stack web development, computer vision and AI-driven security and monitoring systems.',
      'I founded the campus IoT Club and coordinate activities for the Society of Cybersecurity. I’m seeking a Summer 2027 internship in software engineering or cybersecurity.',
    ],
    console: [
      ['name', 'Adam Serhan'],
      ['role', 'Computer Engineering student'],
      ['focus', 'Software · Security · Embedded'],
      ['status', 'Seeking Summer 2027 internship'],
    ],
    stats: [
      { value: '3.70', label: 'CGPA' },
      { value: '2', label: 'Leadership roles' },
      { value: '12', label: 'Projects' },
      { value: '6', label: 'Awards and honors' },
    ],
  },

  skills: [
    { title: 'Languages', items: ['Python', 'C++', 'SQL', 'HTML', 'CSS', 'Object-Oriented Programming'] },
    { title: 'Frameworks & Tools', items: ['React', 'Next.js', 'Node.js', 'Git', 'GitHub', 'VS Code'] },
    { title: 'Security & Hardware', items: ['Network Security', 'IoT', 'OpenCV', 'Machine Learning', 'Computer Vision', 'REST APIs'] },
  ],

  education: {
    degree: 'B.S. in Computer Engineering',
    school: 'American University of Sharjah',
    dates: 'Aug 2025 — May 2029',
    details: 'CGPA 3.70 / 4.00',
    highlight: 'Dean’s List (2026)',
  },

  recognition: {
    awards: [
      '1st Place, Beijing International Youth Science Creation Competition (2025)',
      'Top 30, Dubai Science & Engineering Fair (2025)',
      'Top 5, The Bounty Challenge, GDGoC at UoBD',
      'Alpha Lambda Delta Honor Society (2025)',
      'Odoo Hackathon ’26 and Innovatex ’26 (AUS)',
    ],
    certifications: [
      'Cisco: Introduction to Cybersecurity',
      'Cisco: Networking Basics',
      'IBM: Cybersecurity Fundamentals',
    ],
  },
};
