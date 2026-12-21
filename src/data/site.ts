// All portfolio content lives here. Source: resume PDF + github.com/OutragedKhan916.
// Edit this file to change what the site says.

export type Link = { label: string; href: string };

export type Project = {
  /** 'main' = the important work; 'side' = smaller hobby and fun projects. */
  tier: 'main' | 'side';
  /** Shown at the right of a side-project row. */
  year?: string;
  kind: string;
  status: string;
  title: string;
  subtitle?: string;
  description: string;
  /** Real-world reach, shown as a highlighted line. */
  usage?: string;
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

export type PersonnelBar = {
  label: string; value: number; max: number; decimals?: number; suffix?: string; of?: string;
  /** Set on GitHub bars so the live API value can replace `value`. */
  key?: 'commits' | 'repos' | 'prs';
};
export type PersonnelGroup = { title: string; live?: boolean; bars: PersonnelBar[] };

const gh = 'https://github.com/OutragedKhan916';

export const site = {
  name: 'Adam Serhan',
  role: 'Computer Engineering Student',
  school: 'American University of Sharjah',

  links: {
    github: gh,
    linkedin: 'https://www.linkedin.com/in/adam-serhan',
    email: 'adam_serhan@hotmail.com',
    resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/Adam_Serhan_Resume.pdf`,
  },

  captions: {
    left: ['Computer Engineering', 'American University of Sharjah'],
    right: ['Software Developer', 'Cybersecurity'],
  },

  projectsIntro: 'Software, security and embedded projects, plus what I’ve published on GitHub.',

  projects: [
    {
      tier: 'main',
      kind: 'Full-stack web · AUS',
      status: 'Live',
      title: 'Department Advising Portal',
      subtitle: 'Degree tracking for CS and CE students',
      description: 'A live portal for American University of Sharjah CS and CE students that tracks degree progress and auto-fills courses from a transcript.',
      usage: '3,000+ sign-ins and sessions from AUS students',
      points: [
        'Degree tracking: Shows each student\u2019s progress in one place.',
        'Transcript auto-fill: Fills in courses from a transcript.',
      ],
      stack: ['Full-stack web', 'PostgreSQL', 'Supabase'],
      links: [{ label: 'Open live site', href: 'https://cse-advising.vercel.app' }],
    },
    {
      tier: 'main',
      kind: 'Full-stack web',
      status: 'Featured',
      title: 'Custom E-Commerce Platform',
      subtitle: 'Full-stack shop with authentication and a cart',
      description: 'A full-stack web app with user authentication, a shopping cart, REST APIs for transactions and a responsive UI.',
      points: [
        'Shop flow: User authentication and a shopping cart.',
        'Backend: REST APIs for transactions.',
        'Frontend: Responsive UI across screen sizes.',
      ],
      stack: ['Next.js', 'React', 'Node.js', 'SQL', 'REST APIs'],
    },
    {
      tier: 'main',
      kind: 'Web app · TypeScript',
      status: 'Live',
      title: 'uni-organizer',
      subtitle: 'Student dashboard for the whole semester',
      description: 'A dashboard that keeps to-dos, homework, courses, grades and GPA in one place. It is a React app with account sign-in: each person\u2019s data is private to their account in Supabase and available on any device.',
      points: [
        'Tasks: Due dates, course tags, search, filters and CSV export.',
        'Syllabus import: Reads a PDF or Word syllabus in the browser, and you check the details before saving.',
        'Grades: Weighted per course, with current, best-case and worst-case results, plus GPA gauges.',
        'Calendar: Sends dated tasks, class times and office hours to Google Calendar.',
        'Anywhere: Light and dark mode, usable on phones.',
      ],
      stack: ['React', 'TypeScript', 'Supabase', 'React Router', 'esbuild', 'Google Calendar API'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/uni-organizer/' },
        { label: 'View on GitHub', href: `${gh}/uni-organizer` },
      ],
    },
    {
      tier: 'main',
      kind: 'Browser arcade · IoT Club',
      status: 'Live',
      title: 'IoT Arcade',
      subtitle: 'Browser games with an ESP32 controller',
      description: 'A browser arcade built for the IoT Club, with three games, a main menu and leaderboards. Play with a keyboard, mouse, touch, PS controller or an ESP32 joystick and gyro.',
      usage: '300+ plays at in-person IoT Club events',
      points: [
        'Quickdraw: A reaction duel where the lowest average wins.',
        'Capy Hop: Hop a capybara between the reeds.',
        'Nova Squadron: A twin-stick space shooter with boss waves.',
        'Hardware: The ESP32 connects to the browser over Web Bluetooth.',
      ],
      stack: ['JavaScript', 'HTML', 'CSS', 'ESP32', 'Web Bluetooth'],
      links: [
        { label: 'Open live site', href: 'https://iotclubaus.github.io/iot-arcade/' },
        { label: 'View on GitHub', href: 'https://github.com/IotClubAUS/iot-arcade' },
      ],
    },
    {
      tier: 'side',
      kind: 'Computer vision · Embedded',
      status: 'Featured',
      title: 'AI-Powered Rescue Drone',
      subtitle: 'Autonomous survivor detection for disaster response',
      description: 'An autonomous drone that finds disaster survivors with AI and thermal imaging, then relays their GPS location.',
      points: [
        'AI detection: Finds survivors in disaster scenarios.',
        'Thermal imaging: Helps spot people who are hard to see.',
        'GPS relay: Sends each survivor\u2019s location to rescue teams.',
      ],
      stack: ['Python', 'C++', 'Computer Vision', 'OpenCV'],
    },
    {
      tier: 'side',
      kind: 'AI · Security monitoring',
      status: 'Featured',
      title: 'MSSIE',
      subtitle: 'Mashreq Social Signal Intelligence Engine',
      description: 'An AI system that flags misinformation and sentiment shifts in social data, using privacy-focused pipelines.',
      points: [
        'Signal detection: Flags misinformation and shifts in sentiment in social data.',
        'Privacy first: Data processing pipelines built with privacy in mind.',
      ],
      stack: ['C++', 'JavaScript', 'Machine Learning'],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'Browser games · JavaScript',
      status: 'Live',
      title: 'games-hub',
      subtitle: 'A hub of small browser games',
      description: 'A landing page that links to three games you can play straight in the browser.',
      points: [
        'Real or AI? Spot the AI-made photos before your points burn away.',
        'Tic Tac Toe against an unbeatable minimax AI, on Normal, Hard or Extreme.',
        'IEEE Jeopardy: pick tiles, answer IEEE and engineering clues, and beat the clock.',
      ],
      stack: ['JavaScript', 'HTML', 'CSS', 'Minimax AI'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/games-hub/' },
        { label: 'View on GitHub', href: `${gh}/games-hub` },
      ],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'Cybersecurity game · Society of Cybersecurity',
      status: 'Live',
      title: 'Operation: Packet Hunt',
      subtitle: 'A Wireshark and Nmap mission game',
      description: 'An interactive game made for the Society of Cybersecurity. An intruder is loose on the school network, and players use Wireshark and Nmap to track them down across four missions and a boss fight, finishing with a rank.',
      usage: 'Played by 150+ students in Society of Cybersecurity workshops',
      points: [
        'Players pick an agent codename and pledge to only test systems they own or have permission to test.',
        'Four missions, one boss fight and a rank at the end.',
        'Introduces packet analysis and network scanning in a hands-on format.',
      ],
      stack: ['HTML', 'JavaScript', 'Wireshark', 'Nmap'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/wireshark-demo/' },
        { label: 'View on GitHub', href: `${gh}/wireshark-demo` },
      ],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'Cybersecurity game · AI',
      status: 'Live',
      title: 'Retake the Mainframe',
      subtitle: 'Hack the AI SOC',
      description: 'A puzzle game with a story: a rogue AI has infiltrated the systems, and winning each game takes a piece of it back. Every game you solve gives you a code, and entering it opens the next one.',
      usage: 'Played by 150+ students in Society of Cybersecurity workshops',
      points: [
        'A chain of mini-games, each unlocked by the code from the last.',
        'Built around a security operations centre (SOC) theme.',
      ],
      stack: ['HTML', 'JavaScript'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/hack_the_ai_soc/' },
        { label: 'View on GitHub', href: `${gh}/hack_the_ai_soc` },
      ],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'QR game · JavaScript',
      status: 'Live',
      title: 'agrabeh-quest',
      subtitle: 'Treasures of Agrabah',
      description: 'A QR scavenger hunt. Players scan hidden QR codes to collect treasures, each of which counts once. The Genie Power bar fills as they go, and a win popup appears at the goal.',
      points: [
        'All game data (treasures, points, QR codes, win score) lives in one items.json file.',
        'Printable QR cards and generated QR images.',
        'Progress is saved per phone, and it deploys automatically to GitHub Pages.',
      ],
      stack: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'GitHub Pages'],
      links: [
        { label: 'Open live site', href: 'https://outragedkhan916.github.io/agrabeh-quest/' },
        { label: 'View on GitHub', href: `${gh}/agrabeh-quest` },
      ],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'Robotics · Arduino',
      status: 'Open source',
      title: 'sumo',
      subtitle: 'Autonomous sumo robot kit',
      description: 'A complete kit for building and programming an autonomous sumo robot, for workshops, students and competitions. It senses the opponent with infrared, avoids the ring edge, and drives on a modular 3D-printed chassis.',
      usage: 'Qualified for the quarter-finals in competition',
      points: [
        'Three infrared obstacle sensors (10 to 80 cm) detect the opponent.',
        'Two edge sensors keep the robot inside the dohyo.',
        'Dual 12V metal-gear motors driven by high-power H-bridge drivers.',
        'Four-part 3D-printed chassis on an Arduino-based controller.',
      ],
      stack: ['C++', 'Arduino', 'IoT', '3D printing'],
      links: [{ label: 'View on GitHub', href: `${gh}/sumo` }],
    },
    {
      tier: 'side',
      year: '2026',
      kind: 'Creative coding · Python',
      status: 'Open source',
      title: 'ascii-christmas',
      subtitle: 'A Christmas reel drawn in ASCII',
      description: 'A 21-second vertical (1080 x 1920) Christmas reel drawn entirely in coloured ASCII characters, timed to the beat of the song at 123 BPM. The top half is a cat rendered as ASCII art, and the bottom half is the script itself scrolling past.',
      points: [
        'A comet traces the cat’s outline, a Santa hat drops on, and hearts float up.',
        'Rendered with OpenCV, NumPy, Pillow, pygame and imageio-ffmpeg.',
      ],
      stack: ['Python', 'OpenCV', 'NumPy', 'Pillow'],
      links: [{ label: 'View on GitHub', href: `${gh}/ascii-christmas` }],
    },
  ] satisfies Project[],

  /** Kept but not shown. Move an entry back into `projects` to show it again. */
  hiddenProjects: [
    {
      tier: 'side',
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
  ] satisfies Project[],

  experience: [
    {
      dates: 'Fall 2026 — Present',
      title: 'IT Student Worker',
      org: 'IT Department · American University of Sharjah',
      points: [
        'Provide technical support to students, faculty and staff, troubleshooting hardware, software and connectivity issues.',
        'Assist with computer setup, system configuration, device maintenance and day-to-day IT operations.',
      ],
    },
    {
      dates: 'Fall 2026 — Present',
      title: 'Lab Instructor Assistant',
      org: 'Computer Systems Lab (COE 421) · American University of Sharjah',
      points: [
        'Guide students through computer systems, microcontroller and Arduino/ESP32 lab work and equipment.',
        'Prepare lab setups and troubleshoot hardware and software issues during practical sessions.',
      ],
    },
    {
      dates: 'Spring 2026 — Present',
      title: 'President & Founder',
      org: 'Internet of Things (IoT) Club · AUS',
      points: [
        'Founded and lead a student club for embedded systems and hands-on engineering, growing it into an active campus hub.',
        'Organized 10+ workshops for 300+ students on Arduino, ESP32 and sensor-based IoT prototyping.',
      ],
    },
    {
      dates: 'Spring 2026 — Present',
      title: 'Activities Coordinator',
      org: 'Society of Cybersecurity · AUS',
      points: [
        'Coordinate workshops for 150+ students on ethical hacking, networking fundamentals and core cybersecurity concepts.',
        'Support planning and execution of technical events, driving student engagement and turnout.',
      ],
    },
    {
      dates: 'Fall 2025 — Present',
      title: 'Activities Member',
      org: 'Web Development Club · AUS',
      points: ['Helped plan and run 20+ club events and workshops, supporting member engagement and smooth execution.'],
    },
  ] satisfies Role[],

  about: {
    headline: 'Computer engineering student building secure software, embedded systems and AI-driven tools.',
    body: [
      'I’m Adam Serhan, a second-year Computer Engineering student at the American University of Sharjah with a 3.70 CGPA. My work spans full-stack development, embedded systems and cybersecurity.',
    ],
    more: [
      {
        title: 'What I do',
        text: 'I build full-stack web apps, embedded systems and security tools. My main projects are a live degree-tracking portal for CS and CE students, a full-stack e-commerce platform and uni-organizer, a student dashboard. I’ve also built an autonomous rescue drone and an AI system that flags misinformation.',
      },
      {
        title: 'Right now',
        text: 'I’m in my second year at AUS. I support students, faculty and staff as an IT Department student worker, assist in the COE 421 Computer Systems lab with Arduino and ESP32, run the IoT Club, and coordinate activities for the Society of Cybersecurity.',
      },
      {
        title: 'For fun',
        text: 'On the side I make games (a minimax Tic Tac Toe, a QR treasure hunt, a Wireshark mission game), a sumo robot kit and an ASCII Christmas reel. They’re small, but they’re where I try things out.',
      },
    ],
    personnel: {
      id: 'AS-2029',
      /** Drives the XP bar and level: share of the degree completed today. */
      degree: { start: '2025-08-01', end: '2029-05-31' },
      fields: [
        ['Name', 'Adam Serhan'],
        ['Class', 'Computer Engineering · Year 2'],
        ['Base', 'American University of Sharjah'],
      ],
      // `key` marks values that refresh live from the GitHub API; the number here is the offline snapshot (Dec 2026).
      // The "Fun" group is a joke: replace those numbers with your own real (or fake) counts.
      groups: [
        {
          title: 'Academics',
          bars: [{ label: 'CGPA', value: 3.7, max: 4, decimals: 2, of: '4.00' }],
        },
        {
          title: 'Community',
          bars: [
            { label: 'Students in IoT workshops', value: 300, max: 400, suffix: '+' },
            { label: 'Students in cyber workshops', value: 150, max: 400, suffix: '+' },
            { label: 'Web Dev Club events', value: 20, max: 40, suffix: '+' },
          ],
        },
        {
          title: 'GitHub',
          live: true,
          bars: [
            { label: 'Commits', key: 'commits', value: 364, max: 500 },
            { label: 'Public repos', key: 'repos', value: 10, max: 20 },
            { label: 'Pull requests', key: 'prs', value: 7, max: 20 },
          ],
        },
        {
          title: 'Fun · estimates',
          bars: [
            { label: 'Coffees bought', value: 128, max: 200 },
            { label: 'Energy drinks', value: 64, max: 200 },
            { label: 'All-nighters survived', value: 12, max: 30 },
            { label: 'Hours lost to ESP32 bugs', value: 40, max: 100, suffix: 'h' },
          ],
        },
      ] satisfies PersonnelGroup[],
    },
  },

  skills: [
    { title: 'Languages', items: ['Python', 'C++', 'Java', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
    { title: 'Frameworks & Databases', items: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase'] },
    { title: 'Hardware & Security', items: ['Arduino', 'ESP32', 'IoT', 'Network Security', 'OpenCV', 'Computer Vision', 'Machine Learning'] },
    { title: 'Tools & Concepts', items: ['Git', 'GitHub', 'VS Code', 'Microsoft Office', 'REST APIs', 'Object-Oriented Programming'] },
  ],

  education: {
    degree: 'B.S. in Computer Engineering',
    school: 'American University of Sharjah',
    dates: 'Aug 2025 — May 2029',
    details: 'CGPA 3.70 / 4.00',
    highlight: 'Dean’s List (2026)',
    rows: [
      {
        dates: 'Aug 2025 — May 2029',
        title: 'B.S. Computer Engineering',
        school: 'American University of Sharjah',
        text: 'CGPA 3.70 / 4.00 · Dean’s List (2026) · Alpha Lambda Delta Honor Society. I spend most of my time on embedded systems, full-stack tools and cybersecurity.',
      },
    ],
  },

  recognition: {
    /** Shown as a timeline on the About page, oldest year first. */
    timeline: [
      {
        year: '2025',
        items: [
          { tag: 'Study', title: 'Started B.S. in Computer Engineering', detail: 'American University of Sharjah, Aug 2025 to May 2029' },
          { tag: '1st place', title: 'Beijing International Youth Science Creation Competition' },
          { tag: 'Top 30', title: 'Dubai Science & Engineering Fair' },
          { tag: 'Honor', title: 'Alpha Lambda Delta Honor Society' },
        ],
      },
      {
        year: '2026',
        items: [
          { tag: 'Honor', title: 'Dean’s List', detail: 'CGPA 3.70 / 4.00' },
          { tag: 'Top 5', title: 'The Bounty Challenge', detail: 'GDGoC at UoBD' },
          { tag: 'Hackathon', title: 'Odoo Hackathon ’26' },
          { tag: 'Competition', title: 'Innovatex ’26', detail: 'AUS' },
        ],
      },
    ],
    /** Three columns on the Experience page. */
    cards: [
      {
        tag: '2025 · Competitions',
        title: 'Science & engineering fairs',
        text: '1st Place at the Beijing International Youth Science Creation Competition (2025) and Top 30 at the Dubai Science & Engineering Fair (2025).',
      },
      {
        tag: '2026 · Hackathons',
        title: 'Challenges & hackathons',
        text: 'Top 5 in The Bounty Challenge (GDGoC at UoBD), plus Odoo Hackathon ’26 and Innovatex ’26 at AUS.',
      },
      {
        tag: '2025 — 2026 · Honors',
        title: 'Academic honors',
        text: 'Dean’s List (2026) with a 3.70 CGPA, and membership of the Alpha Lambda Delta Honor Society (2025).',
      },
    ],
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
