import { useEffect, useRef, useState } from 'react';
import skyScene from '../three/skyScene.js';

export default function Intro() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    try { return skyScene(); }
    catch { setFailed(true); }
  }, []);

  // Auto-scroll while the tour is playing
  useEffect(() => {
    if (!playing) return;
    let frame, pos = scrollY;
    document.documentElement.style.scrollBehavior = 'auto';
    const step = () => {
      pos += 1.6;
      scrollTo(0, pos);
      if (pos >= document.body.scrollHeight - innerHeight) return setPlaying(false);
      frame = requestAnimationFrame(step);
    };
    step();
    const stop = e => { if (e.target !== button.current) setPlaying(false); };
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach(n => addEventListener(n, stop, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach(n => removeEventListener(n, stop));
      document.documentElement.style.scrollBehavior = '';
    };
  }, [playing]);

  if (failed) return null;
  return (
    <div className="intro">
      <button ref={button} aria-pressed={playing} onClick={() => setPlaying(!playing)}>
        {playing ? 'Stop tour' : 'Play tour'}
      </button>
    </div>
  );
}
