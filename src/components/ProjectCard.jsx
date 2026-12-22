import { useEffect, useRef } from 'react';
import demoScene from '../three/demoScene.js';

function tilt(e) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = e.currentTarget, r = c.getBoundingClientRect();
  c.style.transform = `perspective(800px) rotateY(${((e.clientX - r.left) / r.width - .5) * 12}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 12}deg)`;
}

export default function ProjectCard({ color, kind, label, title, text, tech }) {
  const box = useRef(null);
  useEffect(() => {
    try { return demoScene(box.current, kind); }
    catch { box.current.style.display = 'none'; }
  }, [kind]);

  return (
    <article className="card" style={{ '--c': color }} onPointerMove={tilt} onPointerLeave={e => (e.currentTarget.style.transform = '')}>
      <div className="demo" ref={box} role="img" aria-label={label} />
      <h3>{title}</h3>
      <p>{text}</p>
      <small>{tech}</small>
    </article>
  );
}
