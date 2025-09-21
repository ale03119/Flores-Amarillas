/* Perro salchicha pixel-art en SVG. Sin assets externos. */
export default function Dog({ bottom = 40, speed = 8, delay = 0 }) {
  const STYLE = {
    ["--dog-bottom"]: `${bottom}px`,
    ["--dog-speed"]: `${speed}s`,
    ["--dog-delay"]: `${delay}s`,
  };
  const OUT = "#000000", BODY = "#2b2b2b", TAN = "#c98b5f";

  return (
    <div className="dog-run" style={STYLE} aria-hidden="true">
      <svg
        className="dog pixelated"
        viewBox="0 0 36 24"
        width="120"
        height="80"
        shapeRendering="crispEdges"
      >
        {/* cola (wag) */}
        <g className="tail" style={{ transformBox: "fill-box", transformOrigin: "right center" }}>
          <rect x="25" y="11" width="4" height="2" fill={OUT}/>
          <rect x="25" y="12" width="4" height="1" fill={BODY}/>
          <rect x="29" y="10" width="2" height="2" fill={OUT}/>
          <rect x="29" y="11" width="2" height="1" fill={BODY}/>
          <rect x="31" y="9"  width="2" height="2" fill={OUT}/>
          <rect x="31" y="10" width="2" height="1" fill={BODY}/>
        </g>

        {/* lomo/cuerpo */}
        <rect x="6" y="9" width="20" height="1" fill={OUT}/>
        <rect x="5" y="10" width="22" height="1" fill={OUT}/>
        <rect x="6" y="10" width="20" height="4" fill={BODY}/>
        <rect x="6" y="14" width="20" height="1" fill={OUT}/>

        {/* cabeza */}
        <rect x="0" y="9" width="6" height="1" fill={OUT}/>
        <rect x="0" y="10" width="1" height="4" fill={OUT}/>
        <rect x="5" y="10" width="1" height="4" fill={OUT}/>
        <rect x="1" y="14" width="5" height="1" fill={OUT}/>
        <rect x="3" y="7" width="3" height="2" fill={OUT}/>     {/* oreja */}
        <rect x="1" y="10" width="4" height="4" fill={BODY}/>    {/* cara */}
        <rect x="4" y="11" width="3" height="3" fill={TAN}/>     {/* hocico */}
        <rect x="7" y="12" width="1" height="2" fill={TAN}/>     {/* mejilla */}
        <rect x="3" y="12" width="1" height="1" fill={OUT}/>     {/* nariz */}
        <rect x="2" y="11" width="1" height="1" fill={OUT}/>     {/* ojo */}

        {/* patas */}
        <rect x="8"  y="15" width="3" height="2" fill={OUT}/>
        <rect x="14" y="15" width="3" height="2" fill={OUT}/>
        <rect x="20" y="15" width="3" height="2" fill={OUT}/>
        <rect x="24" y="15" width="3" height="2" fill={OUT}/>
        <rect x="8"  y="15" width="3" height="1" fill={TAN}/>
        <rect x="14" y="15" width="3" height="1" fill={TAN}/>
        <rect x="20" y="15" width="3" height="1" fill={TAN}/>
        <rect x="24" y="15" width="3" height="1" fill={TAN}/>
      </svg>
    </div>
  );
}
