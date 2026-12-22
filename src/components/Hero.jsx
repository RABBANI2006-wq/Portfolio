import { useEffect, useRef, useState } from 'react';
import stackScene from '../three/stackScene.js';

const data=[['Interface','React, Three.js, Recharts, HTML5, CSS3',0xffb23e],['Server','Node.js, Express, REST APIs, JWT, Socket.io',0x5ee6c4],['Database','MongoDB, Mongoose, SQL',0xff7aa8],['AI','scikit-learn, RAG, Gemini/OpenAI APIs',0x6fb7ff]];

export default function Hero() {
  const [picked, setPicked] = useState(-1);
  const [failed, setFailed] = useState(false);
  const pickedRef = useRef(picked);
  const box = useRef(null);
  pickedRef.current = picked;

  useEffect(() => {
    try { return stackScene(box.current, data, setPicked, () => pickedRef.current); }
    catch { setFailed(true); }
  }, []);

  return (
    <header className="hero">
      <div>
<h1>Shaik Shane Rabbani</h1>
<p>Full stack (MERN) developer in Bengaluru. I build web apps with React, Node.js and MongoDB, with live data and AI features. Looking for a full stack or front-end developer role.</p>
<a className="btn fill" href="#projects">See my projects</a>
<a className="btn" href="https://mail.google.com/mail/?view=cm&fs=1&to=rabbani010506@gmail.com" target="_blank" rel="noopener">Email me</a>
      </div>
      <div>
        <div id="scene" ref={box} hidden={failed} role="img" aria-label="3D model of my tech stack" />
        <div id="layers">
          {data.map(([name], i) => (
            <button key={name} aria-pressed={picked === i} onClick={() => setPicked(i)}>{name}</button>
          ))}
        </div>
        <p id="info" aria-live="polite">
          {picked >= 0 ? data[picked][1] : failed ? 'Pick a layer to see what I use.' : 'Drag to rotate the stack. Pick a layer to see what I use.'}
        </p>
      </div>
    </header>
  );
}
