import { useEffect, useRef, useState } from 'react';

const WORDS = ['Big Data', 'Spark / Kafka', 'ELT Pipelines', 'Deep Learning', 'Agentic AI', 'LLMs / RAG', 'Full Stack'];

export default function Hero() {
  const [text, setText] = useState('');
  const state = useRef({ i: 0, c: 0, del: false });

  useEffect(() => {
    let timer;
    function step() {
      const { i, c, del } = state.current;
      const word = WORDS[i];
      if (!del) {
        const next = c + 1;
        setText(word.slice(0, next));
        if (next === word.length) {
          state.current = { i, c: next, del: true };
          timer = setTimeout(step, 1400);
          return;
        }
        state.current = { i, c: next, del: false };
        timer = setTimeout(step, 90);
      } else {
        const next = c - 1;
        setText(word.slice(0, next));
        if (next === 0) {
          state.current = { i: (i + 1) % WORDS.length, c: 0, del: false };
        } else {
          state.current = { i, c: next, del: true };
        }
        timer = setTimeout(step, 55);
      }
    }
    timer = setTimeout(step, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <div className="hero-tag">// Data Scientist &amp; AI Engineer</div>
        <h1 className="hero-name">
          Mohammad<br />
          <span className="hero-name-accent">Anas.</span>
        </h1>
        <div className="hero-subtitle">
          <em>{text}</em><span className="tw-cursor" /> · ML/DL · <em>Agentic AI</em> · Full Stack
        </div>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View Projects →</a>
          <a href="https://www.linkedin.com/in/anasx2921" className="btn btn-ghost" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  );
}
