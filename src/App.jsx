import { useEffect, useRef, useState } from "react";
import "./app.css";

/* === Flor pixel Minecraft === */
function PixelFlower({ className }) {
  const Y1 = "#ffd21a";   // amarillo claro
  const Y2 = "#f7b200";   // amarillo medio
  const OR = "#f08a00";   // naranja
  const BR = "#6b4b00";   // centro
  const G1 = "#4d6b2a";   // verde oscuro
  const G2 = "#6ea232";   // verde medio
  const G3 = "#81c23a";   // verde claro

  return (
    <svg
      className={`pixelated ${className}`}
      viewBox="0 0 12 16"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* cabeza */}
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

      {/* tallo */}
      <rect x="5" y="6" width="2" height="6" fill={G2}/>
      <rect x="5" y="12" width="2" height="1" fill={G1}/>
      <rect x="5" y="13" width="2" height="2" fill={G1}/>

      {/* hojas */}
      <rect x="2" y="10" width="3" height="1" fill={G1}/>
      <rect x="1" y="11" width="3" height="1" fill={G2}/>
      <rect x="7" y="10" width="3" height="1" fill={G1}/>
      <rect x="8" y="11" width="3" height="1" fill={G2}/>
      <rect x="6" y="6" width="1" height="5" fill={G3} opacity="0.7"/>
    </svg>
  );
}

/* === Ramo 13 flores === */
function Bouquet() {
  return (
    <div className="bouquet">
      {/* fila 1 */}
      <PixelFlower className="bflower f1"/>
      {/* fila 2 */}
      <PixelFlower className="bflower f2"/>
      <PixelFlower className="bflower f3"/>
      <PixelFlower className="bflower f4"/>
      {/* fila 3 */}
      <PixelFlower className="bflower f5"/>
      <PixelFlower className="bflower f6"/>
      <PixelFlower className="bflower f7"/>
      <PixelFlower className="bflower f8"/>
      {/* fila 4 */}
      <PixelFlower className="bflower f9"/>
      <PixelFlower className="bflower f10"/>
      <PixelFlower className="bflower f11"/>
      <PixelFlower className="bflower f12"/>
      <PixelFlower className="bflower f13"/>
    </div>
  );
}

/* === Frases === */
const FRASES = [
  "Tal vez las rosas no son eternas, pero mi amor por vos sí.",
  "No es un detalle físico, es algo que perdurará en la red.",
  "En mi mundo sos como el diamante en Minecraft: raro, brillante e imposible de reemplazar.",
  "Nuestro amor es como el Netherite: no se rompe, resiste a todo.",
  "Tenés la fortaleza de la obsidiana, pero la ternura de la lana más suave.",
  "Vos sos mi bioma favorito, donde siempre quiero volver."
];

/* === Fondo estrellado con canvas === */
function useStarfield(canvasRef) {
  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");
    let w, h, raf, stars;

    const R = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      const count = Math.min(220, Math.floor((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        s: Math.random() * 1.4 + 0.2,
        v: Math.random() * 0.25 + 0.05
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const st of stars) {
        st.y += st.v * (1.5 - st.z);
        if (st.y > h) { st.y = -2; st.x = Math.random() * w; }
        const size = st.s * (1.8 - st.z);
        ctx.globalAlpha = 0.5 + 0.5 * (1 - st.z);
        ctx.fillRect(st.x, st.y, size, size);
      }
      ctx.globalAlpha = 1;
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

export default function App() {
  const canvasRef = useRef(null);
  useStarfield(canvasRef);

  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setIdx((p) => (p + 1) % FRASES.length), 4000);
    return () => clearTimeout(t);
  }, [idx]);

  return (
    <main className="universe">
      <canvas ref={canvasRef} className="stars"/>
      <section className="space-copy">
        <div className="phrase in">{FRASES[idx]}</div>
      </section>
      <div className="flowers-btm">
        <Bouquet/>
      </div>
    </main>
  );
}

