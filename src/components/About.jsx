import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    label: 'Data & Engineering', color: 'var(--accent)',
    skills: [{ name: 'Big Data', pct: 92 }, { name: 'ETL / ELT', pct: 88 }, { name: 'SQL / NoSQL', pct: 85 }],
  },
  {
    label: 'ML / AI', color: 'var(--accent2)',
    skills: [{ name: 'ML / DL', pct: 87 }, { name: 'LLMs / Agents', pct: 83 }, { name: 'NLP / CV', pct: 78 }],
  },
  {
    label: 'Development', color: '#ff6b9d',
    skills: [{ name: 'FastAPI', pct: 88 }, { name: 'React / TS', pct: 75 }, { name: 'Docker / CI', pct: 80 }],
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-fill').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.dataset.width; }, 200);
          });
        }
      });
    }, { threshold: 0.15 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal">About</div>
        <div className="about-grid reveal">
          <div className="about-text">
            <p>I&apos;m <strong>Mohammad Anas</strong>, a Data Scientist and AI Engineer based in <strong>Islamabad, Pakistan</strong>. I build intelligent systems end-to-end — from the data pipeline all the way to a working product people can use.</p>
            <p>My core strength is <strong>big data engineering</strong> — designing pipelines that collect, clean, and move data at scale reliably. On top of that I train ML and deep learning models, build <strong>agentic AI systems</strong>, and ship full-stack applications.</p>
            <p>I&apos;m fluent across the stack: databases, DevOps, MLOps — whatever it takes to get from idea to deployment.</p>
            <div className="about-cta">
              <a href="https://www.linkedin.com/in/anasx2921" className="btn btn-ghost" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            </div>
          </div>
          <div className="skills-col">
            {skillGroups.map(g => (
              <div key={g.label} className="skill-group">
                <div className="skill-group-label">{g.label}</div>
                <div className="skill-bars">
                  {g.skills.map(s => (
                    <div key={s.name} className="skill-row">
                      <span className="skill-name">{s.name}</span>
                      <div className="skill-track">
                        <div className="skill-fill" style={{ background: g.color }} data-width={s.pct + '%'} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
