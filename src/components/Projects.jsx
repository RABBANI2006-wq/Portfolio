import ProjectCard from './ProjectCard.jsx';

// Add a new project by adding an object here (kind: 'machine' or 'mail')
const projects = [
  { color: 'var(--amber)', kind: 'machine', label: 'Animated 3D gears. Drag to rotate.', title: 'AI Predictive Maintenance', text: 'A 3D dashboard that monitors and predicts machine health using machine learning and IoT, with live sensor streaming.', tech: 'MongoDB, Express, React, Node.js, Three.js, Recharts, SSE' },
  { color: 'var(--blue)', kind: 'mail', label: 'Animated 3D envelope being scanned. Drag to rotate.', title: 'PhishGuard', text: 'Hackathon phishing email analyser built in a team of four. I wrote the email parser, header and attachment analysis, and SPF, DKIM and DMARC checks.', tech: 'Python, React, BeautifulSoup, scikit-learn, RAG, LLM APIs' }
];

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(p => <ProjectCard key={p.title} {...p} />)}
      </div>
    </section>
  );
}
