import { useEffect, useRef } from 'react';

const cards = [
  {
    num: '01 / Data Science', title: 'Data Engineering & Big Data',
    desc: 'End-to-end ELT pipelines and large-scale data infrastructure. From raw ingestion to production-ready data products.',
    tags: ['Apache Kafka', 'Spark', 'MongoDB', 'PostgreSQL', 'ETL Pipelines'],
  },
  {
    num: '02 / AI & ML', title: 'ML, Deep Learning & Agentic AI',
    desc: 'Training models, building neural networks, and designing autonomous multi-agent systems that reason and act.',
    tags: ['PyTorch', 'LangChain', 'Multi-Agent', 'NLP', 'LLMs'],
  },
  {
    num: '03 / Engineering', title: 'Full Stack Development',
    desc: 'Shipping AI products with production-grade APIs and clean interfaces — from model to deployed application.',
    tags: ['FastAPI', 'React', 'TypeScript', 'Docker', 'MLOps'],
  },
];

export default function Expertise() {
  const gridRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.expertise-card').forEach((c, i) =>
            setTimeout(() => c.classList.add('in'), i * 130)
          );
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    if (gridRef.current) obs.observe(gridRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="expertise">
      <div className="container">
        <div className="section-label reveal">Core Expertise</div>
        <div className="expertise-grid reveal" ref={gridRef}>
          {cards.map(c => (
            <div key={c.num} className="expertise-card">
              <div className="exp-num">{c.num}</div>
              <div className="exp-title">{c.title}</div>
              <div className="exp-desc">{c.desc}</div>
              <div className="exp-tags">
                {c.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
