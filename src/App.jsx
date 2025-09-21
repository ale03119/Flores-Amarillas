// /src/App.jsx
import { useEffect, useRef, useState } from "react";
import "./App.css";
// arriba
import Dog from "./Dog";

// dentro de <main>, al final, activable:
{true && <Dog bottom={40} speed={8} delay={0} />}


/* Flor pixel */
function PixelFlower({ className }) {
  const Y1="#ffd21a", Y2="#f7b200", OR="#f08a00", BR="#6b4b00";
  const G1="#4d6b2a", G2="#6ea232", G3="#81c23a";
  return (
    <svg className={`pixelated ${className||""}`} viewBox="0 0 12 16" aria-hidden="true" shapeRendering="crispEdges">
      <rect x="4" y="0" width="4" height="1" fill={Y1}/>
      <rect x="3" y="1" width="2" height="1" fill={Y1}/>
      <rect x="5" y="1" width="2" height="1" fill={Y2}/>
      <rect x="7" y="1" width="2" height="1" fill={Y1}/>
      <rect x="2" y="2" width="2" height="1" fill={Y1}/>
      <rect x="4" y="2" width="2" height="1" fill={BR}/>
      <rect x="6" y="2" width="2" height="1" fill={OR}/>
      <rect x="8" y="2" width="2" height="1" fill={Y1}/>
      <rect x="2" y="3" width="2" height="1" fill={Y2}/>
      <rect x="4" y="3" width="2" height="1" fill={Y1}/>
      <rect x="6" y="3" width="2" height="1" fill={OR}/>
      <rect x="8" y="3" width="2" height="1" fill={Y2}/>
      <rect x="3" y="4" width="2" height="1" fill={Y1}/>
      <rect x="5" y="4" width="2" height="1" fill={BR}/>
      <rect x="7" y="4" width="2" height="1" fill={Y2}/>
      <rect x="4" y="5" width="4" height="1" fill={Y1}/>
      <rect x="5" y="6" width="2" height="6" fill={G2}/>
      <rect x="5" y="12" width="2" height="1" fill={G1}/>
      <rect x="5" y="13" width="2" height="2" fill={G1}/>
      <rect x="2" y="10" width="3" height="1" fill={G1}/>
      <rect x="1" y="11" width="3" height="1" fill={G2}/>
      <rect x="7" y="10" width="3" height="1" fill={G1}/>
      <rect x="8" y="11" width="3" height="1" fill={G2}/>
      <rect x="6" y="6" width="1" height="5" fill={G3} opacity="0.7"/>
    </svg>
  );
}

/* Ramo piramidal */
function Bouquet(){
  return (
    <div className="bouquet" aria-label="Ramo de flores">
      {Array.from({length:13}).map((_,i)=>(
        <PixelFlower key={i} className={`bflower f${i+1}`} />
      ))}
    </div>
  );
}

/* Frases */
const FRASES=[
  "Tal vez las rosas no son eternas, pero mi amor por vos sí.",
  "No es un detalle físico, es algo que perdurará en la red.",
  "En mi mundo sos como el diamante en Minecraft: raro, brillante e imposible de reemplazar.",
  "Nuestro amor es como el Netherite: no se rompe, resiste a todo.",
  "Tenés la fortaleza de la obsidiana, pero la ternura de la lana más suave.",
  "Vos sos mi bioma favorito, donde siempre quiero volver."
];

/* Estrellas */
/* === Fondo estrellado con estrellas fugaces === */
function useStarfield(canvasRef) {
  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    let w, h, raf;
    let stars = [];
    let meteors = [];
    let lastSpawn = 0;

    const R = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      const count = Math.min(220, Math.floor((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        s: Math.random() * 1.4 + 0.2,
        v: Math.random() * 0.25 + 0.05,
      }));
      meteors = [];
    };

    const spawnMeteor = () => {
      // nace fuera de la pantalla arriba/izq con vector diagonal
      const fromTop = Math.random() < 0.6;
      const x = fromTop ? Math.random() * w * 0.8 : -80;
      const y = fromTop ? -40 : Math.random() * h * 0.5;
      const speed = 8 + Math.random() * 6;             // px/frame (rápido)
      const angle = (Math.PI / 180) * (fromTop ? 25 + Math.random() * 15 : 35 + Math.random() * 10);
      meteors.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 60 + Math.random() * 40,              // frames
        len: 140 + Math.random() * 120,                 // longitud de cola
      });
    };

    const drawMeteor = (m) => {
      // cola con degradado
      const tx = m.x - (m.vx * m.len) / (m.vx * m.vx + m.vy * m.vy) ** 0.5;
      const ty = m.y - (m.vy * m.len) / (m.vx * m.vx + m.vy * m.vy) ** 0.5;
      const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, "rgba(255,255,255,0.9)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      // “cabeza”
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = 0.9;
      ctx.fillRect(m.x - 1, m.y - 1, 2, 2);
      ctx.globalAlpha = 1;
    };

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h);

      // estrellas de fondo
      ctx.fillStyle = "#fff";
      for (const st of stars) {
        st.y += st.v * (1.5 - st.z);
        if (st.y > h) { st.y = -2; st.x = Math.random() * w; }
        const size = st.s * (1.8 - st.z);
        ctx.globalAlpha = 0.5 + 0.5 * (1 - st.z);
        ctx.fillRect(st.x, st.y, size, size);
      }
      ctx.globalAlpha = 1;

      // spawner: ~1 meteoro cada 1.5–3.5 s
      if (!lastSpawn) lastSpawn = t;
      if (t - lastSpawn > 1500 + Math.random() * 2000 && meteors.length < 2) {
        spawnMeteor();
        lastSpawn = t;
      }

      // actualizar y dibujar meteoros
      meteors = meteors.filter((m) => {
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        const alive = m.life < m.maxLife && m.x < w + 200 && m.y < h + 200;
        if (alive) drawMeteor(m);
        return alive;
      });

      raf = requestAnimationFrame(tick);
    };

    R();
    window.addEventListener("resize", R);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", R);
    };
  }, [canvasRef]);
}


export default function App(){
  const canvasRef=useRef(null); useStarfield(canvasRef);
  const [idx,setIdx]=useState(0);
  useEffect(()=>{ const t=setTimeout(()=>setIdx(p=>(p+1)%FRASES.length),4000); return ()=>clearTimeout(t); },[idx]);

  return (
    <main className="universe">
      <canvas ref={canvasRef} className="stars"/>
      <section className="space-copy" aria-live="polite" aria-atomic="true">
        <div className="phrase">{FRASES[idx]}</div>
      </section>
      <div className="flowers-btm">
        <Bouquet/>
      </div>
    </main>
  );
}




