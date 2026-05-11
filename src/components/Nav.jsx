import { useEffect, useRef, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
      setProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div className="scroll-progress" style={{ width: progress + '%' }} />
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-logo">MA.</div>
        <div className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          {['expertise','projects','about','contact'].map(s => (
            <a key={s} href={`#${s}`} onClick={close}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          ))}
        </div>
        <button
          className={`hamburger${open ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}
