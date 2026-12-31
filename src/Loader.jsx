import React, { useEffect, useRef, useState } from "react";
import { Logo, src } from "./ui";

const captions = [
  "Ouverture des volets",
  "Chauffe des piscines",
  "L'air de Camargue",
  "Bienvenue aux Manades",
];

export function Loader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState("loading");
  const [gust, setGust] = useState(0);
  const [puffs, setPuffs] = useState([]);
  const boostRef = useRef(0);
  const finishedRef = useRef(false);
  const readyRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPct(100);
      const t = setTimeout(() => setPhase("opening"), 180);
      const t2 = setTimeout(() => setPhase("done"), 480);
      return () => {
        clearTimeout(t);
        clearTimeout(t2);
      };
    }

    const img = new Image();
    img.src = src("cover");
    const imgDone = new Promise((res) => {
      if (img.complete) res();
      else {
        img.onload = res;
        img.onerror = res;
      }
    });
    const fontsDone = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([imgDone, fontsDone]).then(() => {
      readyRef.current = true;
    });

    const safety = setTimeout(() => {
      readyRef.current = true;
    }, 1200);

    const start = performance.now();
    const duration = 2000;
    let raf = 0;

    function tick(now) {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const base = Math.min(1, elapsed / duration);
      const eased =
        base < 0.5 ? 2 * base * base : 1 - Math.pow(-2 * base + 2, 2) / 2;
      let next = Math.min(100, Math.round(eased * 100 + boostRef.current));

      if (next >= 96 && !readyRef.current) {
        next = 96;
      }

      setPct(next);

      if (next >= 100) {
        finishedRef.current = true;
        setTimeout(() => setPhase("opening"), 200);
        setTimeout(() => setPhase("done"), 980);
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, []);

  if (phase === "done") return null;

  const captionIndex = pct < 26 ? 0 : pct < 54 ? 1 : pct < 82 ? 2 : 3;
  const t = pct / 100;
  const sunX = 48 + t * 264;
  const sunY = 92 - Math.sin(t * Math.PI) * 56;
  const boatX = 34 + t * 284;

  function triggerGust(e) {
    if (phase !== "loading" || finishedRef.current) return;
    if (e.target.closest("button")) return;
    boostRef.current += 22;
    setGust((g) => g + 1);
    const id = Date.now() + Math.random();
    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    setPuffs((prev) => [...prev.slice(-4), { id, x, y }]);
    setTimeout(() => {
      setPuffs((prev) => prev.filter((p) => p.id !== id));
    }, 700);
  }

  function skip(e) {
    e.stopPropagation();
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPct(100);
    setPhase("opening");
    setTimeout(() => setPhase("done"), 820);
  }

  return (
    <div
      className={"mv-loader " + (phase === "opening" ? "mv-opening" : "")}
      role="status"
      aria-live="polite"
      aria-label="Chargement du Camping Les Manades"
      onClick={triggerGust}
    >
      <div className="mv-shutter mv-shutter-left" aria-hidden="true" />
      <div className="mv-shutter mv-shutter-right" aria-hidden="true" />

      {puffs.map((p) => (
        <span
          key={p.id}
          className="mv-puff"
          style={{ left: p.x, top: p.y }}
          aria-hidden="true"
        />
      ))}

      <div className="mv-loader-stage">
        <div className="mv-loader-brand">
          <Logo />
        </div>

        <div className="mv-scene" aria-hidden="true">
          <svg viewBox="0 0 360 148" fill="none">
            <path
              d="M48 92 Q180 -14 312 92"
              stroke="#273d36"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeDasharray="3 6"
              strokeLinecap="round"
            />
            <g transform={`translate(${sunX}, ${sunY})`}>
              <g className="mv-sun-rays">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="-17"
                    x2="0"
                    y2="-23"
                    stroke="#c83728"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    transform={`rotate(${deg})`}
                  />
                ))}
              </g>
              <circle r="11.5" fill="#c83728" />
            </g>
            <g
              className="mv-gulls"
              stroke="#273d36"
              strokeWidth="1.35"
              strokeLinecap="round"
            >
              <path d="M98 34 q6 -6 12 0 q6 -6 12 0" />
              <path
                d="M232 24 q4.5 -4.5 9 0 q4.5 -4.5 9 0"
                strokeOpacity="0.7"
              />
            </g>
            <line
              x1="20"
              y1="108"
              x2="340"
              y2="108"
              stroke="#273d36"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <path
              d={`M 24 114 Q ${(24 + boatX) / 2} 109 ${boatX - 10} 114`}
              stroke="#c83728"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
            {/* Minimalist Camargue camper / cross silhouette moving along the horizon */}
            <g transform={`translate(${boatX}, 102)`}>
              <g
                key={gust}
                className={"mv-boat " + (gust > 0 ? "mv-boat-hop" : "")}
              >
                <rect
                  x="-17"
                  y="-12"
                  width="34"
                  height="16"
                  rx="4"
                  fill="#273d36"
                />
                <path d="M-12 -12h18l4 6h-22z" fill="#c83728" />
                <rect x="-12" y="-8" width="9" height="5" rx="1" fill="#faf7ef" />
                <rect x="2" y="-8" width="10" height="5" rx="1" fill="#faf7ef" />
                <circle cx="-9" cy="5" r="3.5" fill="#faf7ef" stroke="#273d36" strokeWidth="1.5" />
                <circle cx="9" cy="5" r="3.5" fill="#faf7ef" stroke="#273d36" strokeWidth="1.5" />
              </g>
            </g>
            <path
              className="mv-wave"
              d="M12 117 q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0"
              stroke="#173c4a"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              className="mv-wave-slow"
              d="M28 127 q16 -4 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0"
              stroke="#273d36"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="mv-loader-meta">
          <p className="mv-loader-caption" key={captionIndex}>
            {captions[captionIndex]}
          </p>
          <span className="mv-loader-num">
            {String(pct).padStart(2, "0")}
          </span>
        </div>

        <div className="mv-loader-foot">
          <span className="mv-loader-hint">
            Touchez l'écran pour un souffle de mistral
          </span>
          <button type="button" className="mv-loader-skip" onClick={skip}>
            Entrer
          </button>
        </div>
      </div>
    </div>
  );
}
