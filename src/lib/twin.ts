import { site } from '../data/site';

/** Suggested questions. The dock shows four at a time and "Shuffle" rotates through them. */
export const QUESTIONS = [
  'What are your projects?',
  'What’s your tech stack?',
  'Tell me about the IoT Club',
  'How do I contact you?',
  'What awards have you won?',
  'Where do you study?',
  'What’s on your GitHub?',
  'Are you open to internships?',
];

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));

/** Answers come straight from site data. No network and no AI backend. */
export function answer(question: string): string {
  const q = question.toLowerCase();
  const { projects, skills, experience, links, education, recognition } = site;

  if (has(q, ['intern', 'hire', 'job', 'available', 'looking', 'seeking', 'open to'])) {
    return `Yes. I’m seeking a Summer 2027 internship in software engineering or cybersecurity. You can reach me at ${links.email}.`;
  }
  if (has(q, ['contact', 'email', 'reach', 'linkedin', 'message'])) {
    return `Email ${links.email}, or find me on LinkedIn (linkedin.com/in/adam-serhan) and GitHub (github.com/OutragedKhan916). The mail icon on the right opens a message form.`;
  }
  if (has(q, ['iot', 'club', 'cyber', 'society', 'experience', 'lead', 'founder'])) {
    return experience.map((r) => `${r.title}, ${r.org} (${r.dates}). ${r.points[0]}`).join('\n\n');
  }
  if (has(q, ['award', 'honor', 'honour', 'won', 'competition', 'hackathon', 'cert'])) {
    return [...recognition.awards, ...recognition.certifications.map((c) => `Certification: ${c}`)].join('\n');
  }
  if (has(q, ['stack', 'skill', 'tech', 'language', 'tools', 'framework'])) {
    return skills.map((s) => `${s.title}: ${s.items.join(', ')}`).join('\n');
  }
  if (has(q, ['github', 'repo', 'open source', 'code'])) {
    const repos = projects.filter((p) => p.status !== 'Featured').map((p) => p.title);
    return `${repos.length} public repositories on GitHub: ${repos.join(', ')}. See github.com/OutragedKhan916.`;
  }
  if (has(q, ['project', 'built', 'build', 'flagship', 'work', 'drone', 'mssie', 'commerce', 'advising'])) {
    return projects.filter((p) => p.status === 'Featured').map((p) => `${p.title}: ${p.description}`).join('\n\n');
  }
  if (has(q, ['study', 'school', 'university', 'gpa', 'cgpa', 'education', 'degree', 'major', 'aus'])) {
    return `${education.degree} at ${education.school} (${education.dates}). ${education.details}, ${education.highlight}.`;
  }
  if (has(q, ['resume', 'cv'])) {
    return 'Use the CV button on the Home screen to open my resume as a PDF.';
  }
  if (has(q, ['who', 'about', 'yourself', 'you'])) {
    return `${site.name}: ${site.about.headline}`;
  }
  return 'I can answer questions about my projects, tech stack, experience, awards, education and how to contact me. Try one of the suggestions.';
}
