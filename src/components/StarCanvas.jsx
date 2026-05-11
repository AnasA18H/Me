import { useEffect, useRef } from 'react';

export default function StarCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W, H, stars = [], shooters = [], raf;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.2 + 0.2,
        s: Math.random() * 0.4 + 0.1,
        a: Math.random() * Math.PI * 2,
      });
    }

    function spawnShooter() {
      const angle = (Math.PI / 180) * (30 + Math.random() * 20);
      const speed = 8 + Math.random() * 8;
      shooters.push({
        x: Math.random() * W * 0.7,
        y: Math.random() * H * 0.35,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 120 + Math.random() * 180,
        life: 1,
      });
      setTimeout(spawnShooter, 1400 + Math.random() * 2600);
    }
    const spawnTimer = setTimeout(spawnShooter, 900);

    function draw() {
      ctx.clearRect(0, 0, W, H);

      stars.forEach(s => {
        s.a += s.s * 0.01;
        const alpha = 0.4 + 0.4 * Math.sin(s.a);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,195,${alpha})`;
        ctx.fill();
      });

      shooters.forEach((sh, i) => {
        sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.018;
        if (sh.life <= 0 || sh.x > W + 50 || sh.y > H + 50) {
          shooters.splice(i, 1); return;
        }
        const mag = Math.hypot(sh.vx, sh.vy);
        const tailX = sh.x - sh.vx * (sh.len / mag);
        const tailY = sh.y - sh.vy * (sh.len / mag);
        const grad = ctx.createLinearGradient(tailX, tailY, sh.x, sh.y);
        grad.addColorStop(0, `rgba(0,229,195,0)`);
        grad.addColorStop(0.6, `rgba(0,229,195,${sh.life * 0.5})`);
        grad.addColorStop(1, `rgba(255,255,255,${sh.life})`);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(sh.x, sh.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = 'rgba(0,229,195,0.8)';
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${sh.life})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(spawnTimer);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="stars-canvas" />;
}
