import { useEffect, useRef } from 'react';

const projects = [
  {
    num: '01', title: 'HireMate', badge: 'AI Agent',
    href: 'https://github.com/AnasA18H/Hiremate',
    desc: 'End-to-end AI job search workspace — scrapes LinkedIn, tailors ATS resumes with LLMs, writes cover letters, and automates Easy Apply submissions.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Playwright', 'Groq'],
  },
  {
    num: '02', title: 'SAM.gov AI', badge: 'NLP',
    href: 'https://github.com/AnasA18H/Sam-Gov-AI',
    desc: 'Automatically fetches and analyzes US government contract solicitations — extracting requirements, deadlines, and eligibility using NLP.',
    stack: ['Python', 'FastAPI', 'NLP', 'Docker'],
  },
  {
    num: '03', title: 'LaunchMind', badge: 'Multi-Agent',
    href: 'https://github.com/AnasA18H/launchmind-i221987',
    desc: 'CEO, Product, Engineer, Marketing & QA agents collaborate autonomously to turn a raw startup idea into a full product spec, landing page, and marketing plan.',
    stack: ['Python', 'LangChain', 'LLM', 'Groq', 'Agentic AI'],
  },
  {
    num: '04', title: 'Spotify Big Data Clone', badge: 'Data Eng.',
    href: 'https://github.com/AnasA18H/Spotify-Clone-using-Big-Data',
    desc: 'Full-featured music streaming platform powered by a real big data stack — event streaming, real-time analytics, and distributed storage.',
    stack: ['Kafka', 'Spark', 'MongoDB', 'Flask', 'Python'],
  },
  {
    num: '05', title: 'Wildfire Analysis', badge: 'ML + Geo',
    href: 'https://github.com/AnasA18H/WildFire_Analysis',
    desc: 'Satellite imagery ML pipeline for detecting active wildfires, classifying burn severity levels, and visualizing damage on an interactive geospatial map.',
    stack: ['Python', 'PyTorch', 'Folium', 'Satellite Imagery'],
  },
];

export default function Projects() {
  const listRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.project-item').forEach((c, i) =>
            setTimeout(() => c.classList.add('in'), i * 100)
          );
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    if (listRef.current) obs.observe(listRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-label reveal">Selected Projects</div>
        <div className="projects-list reveal" ref={listRef}>
          {projects.map(p => (
            <a key={p.num} className="project-item" href={p.href} target="_blank" rel="noreferrer">
              <div className="proj-num">{p.num}</div>
              <div className="proj-content">
                <div className="proj-title">
                  {p.title} <span className="proj-badge">{p.badge}</span>
                </div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-stack">
                  {p.stack.map(s => <span key={s}>{s}</span>)}
                </div>
              </div>
              <div className="proj-arrow">↗</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
