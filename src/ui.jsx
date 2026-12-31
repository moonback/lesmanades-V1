import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { routes, siteInfo } from "./data";

import heroImg from "./assets/images/camargue_hero_panorama_1798751328559.jpg";
import aquaticImg from "./assets/images/camargue_aquatic_park_1798751329229.jpg";
import lodgeImg from "./assets/images/camargue_mobilhome_prestige_1798751328243.jpg";
import terraceImg from "./assets/images/camargue_terrace_bar_1798751329873.jpg";
import mapImg from "./assets/images/camargue_domain_map_1798751332389.jpg";
import nightImg from "./assets/images/camargue_night_camp_1798751331868.jpg";

// Map semantic visual keys to the 6 generated Camargue illustrations with tailored focal crops
const mediaLibrary = {
  cover: { file: heroImg, pos: "50% 52%" },
  "cover-left": { file: heroImg, pos: "14% 62%" },
  "cover-right": { file: heroImg, pos: "84% 44%" },
  aquatic: { file: aquaticImg, pos: "50% 50%" },
  "aquatic-left": { file: aquaticImg, pos: "24% 58%" },
  "aquatic-right": { file: aquaticImg, pos: "76% 45%" },
  lodge: { file: lodgeImg, pos: "50% 50%" },
  "lodge-left": { file: lodgeImg, pos: "28% 50%" },
  "lodge-right": { file: lodgeImg, pos: "76% 52%" },
  "lodge-jacuzzi": { file: lodgeImg, pos: "20% 78%" },
  terrace: { file: terraceImg, pos: "50% 50%" },
  "terrace-left": { file: terraceImg, pos: "16% 62%" },
  "terrace-right": { file: terraceImg, pos: "76% 54%" },
  map: { file: mapImg, pos: "50% 50%" },
  "map-pitches": { file: mapImg, pos: "68% 62%" },
  "map-campers": { file: mapImg, pos: "86% 64%" },
  "map-marshes": { file: mapImg, pos: "82% 88%" },
  "map-reception": { file: mapImg, pos: "26% 22%" },
  night: { file: nightImg, pos: "50% 50%" },
  "night-left": { file: nightImg, pos: "20% 60%" },
  "night-right": { file: nightImg, pos: "80% 50%" },
  "night-pool": { file: nightImg, pos: "72% 76%" },
};

export const src = (id) => (mediaLibrary[id] || mediaLibrary.cover).file;
export const mediaPos = (id) => (mediaLibrary[id] || mediaLibrary.cover).pos;
export const num = (n) => String(n).padStart(2, "0");

export function Photo({ id, alt = "", className = "", eager = false, style }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={"photo " + className} style={style}>
      {failed ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "linear-gradient(135deg, #e7e2d3, #cbd8d2)",
            display: "grid",
            placeItems: "center",
            color: "#273d36",
            padding: 16,
            textAlign: "center",
            fontSize: 13,
          }}
        >
          <span>{alt || "Camping Les Manades · Camargue"}</span>
        </div>
      ) : (
        <img
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          referrerPolicy="no-referrer"
          src={src(id)}
          style={{ objectPosition: mediaPos(id) }}
          onError={() => setFailed(true)}
        />
      )}
    </figure>
  );
}

export function Arrow({ deg = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="18"
      viewBox="0 0 26 18"
      style={{ transform: "rotate(" + deg + "deg)" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <path d="M0 9h24m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Action({ to, children, solid = false, ...props }) {
  const Tag = to ? Link : "button";
  return (
    <Tag
      to={to}
      className={"label action " + (solid ? "solid" : "")}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Logo() {
  return (
    <svg
      role="img"
      aria-label="Camping Les Manades"
      className="logo"
      viewBox="0 0 820 104"
      fill="currentColor"
    >
      <text
        x="410"
        y="78"
        textAnchor="middle"
        fontFamily="'Syne Variable', 'Syne', sans-serif"
        fontSize="74"
        fontWeight="600"
        letterSpacing="-1.4"
      >
        LES MANADES
      </text>
    </svg>
  );
}

export function Sun() {
  return (
    <svg
      aria-hidden="true"
      className="sun"
      viewBox="0 0 120 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
    >
      {Array.from({ length: 29 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + (i * 6 - 84) + " 60 54)"}
          d={"M60 31L60 " + (i % 2 ? 13 + (i % 3) : 2 + (i % 4))}
        />
      ))}
      <path d="M41 54a19 19 0 0 1 38 0M3 55Q10 53 18 55T33 55T48 55T63 55T78 55T93 55T108 55L117 54M17 61Q22 59 30 61T45 61T60 61T75 61T90 61T103 61M31 67q6-2 14 0t15 0t15 0t14 0M48 72q5 1.6 12 0t12 0" />
    </svg>
  );
}

export function Modal({ label, close, children, className = "" }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current,
      trigger = document.activeElement;
    d.showModal();
    return () => {
      d.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <button aria-label="Fermer" className="close" onClick={close}>
        <span />
      </button>
      {children}
    </dialog>
  );
}

export function Controls({ i, count, change }) {
  return (
    <div className="controls">
      <span className="count label" aria-live="polite">
        {num(i + 1)}
        <i style={{ "--progress": ((i + 1) / count) * 100 + "%" }} />
        {num(count)}
      </span>
      {[-1, 1].map((v) => (
        <button
          key={v}
          aria-label={v < 0 ? "Image précédente" : "Image suivante"}
          className="circle"
          onClick={() => change((i + v + count) % count)}
        >
          <Arrow deg={v < 0 ? 180 : 0} />
        </button>
      ))}
    </div>
  );
}

export function useSwipe(step) {
  const start = useRef([]);
  return {
    onTouchStart: (e) =>
      (start.current = [e.touches[0].clientX, e.touches[0].clientY]),
    onTouchEnd: (e) => {
      const dx = start.current[0] - e.changedTouches[0].clientX,
        dy = start.current[1] - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4))
        step(dx > 0 ? 1 : -1);
    },
  };
}

export function Viewer({ photos, captions, index, close }) {
  const [i, set] = useState(index);
  function step(d) {
    set((prev) => (prev + d + photos.length) % photos.length);
  }
  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [photos.length]);
  return (
    <Modal close={close} label="Visionneuse" className="viewer">
      <div className="slide" {...useSwipe(step)}>
        <img
          key={i}
          alt={captions[i]}
          src={src(photos[i])}
          style={{ objectPosition: mediaPos(photos[i]) }}
        />
      </div>
      <div className="row">
        <em>{captions[i]}</em>
        <Controls i={i} count={photos.length} change={set} />
      </div>
    </Modal>
  );
}

const menuPics = [
  "cover",
  "map-reception",
  "lodge",
  "terrace",
  "aquatic",
  "map-pitches",
  "cover-right",
  "cover-left",
  "map",
  "terrace-left",
  "lodge-jacuzzi",
  "aquatic-right",
  "map-campers",
  "night",
  "night-pool",
];

export function Menu({ close }) {
  const [pic, set] = useState("cover");
  return (
    <Modal close={close} label="Sommaire du site" className="menu">
      <Photo id={pic} key={pic} eager alt="Camping Les Manades en Camargue" />
      <nav>
        <Link to="/" onClick={close} aria-label="Accueil Camping Les Manades">
          <Logo />
        </Link>
        <div>
          {[
            Object.entries(routes).slice(1, 7),
            Object.entries(routes).slice(7),
          ].map((group, i) => (
            <div key={i}>
              {group.map(([url, title], j) => {
                const preview = () => set(menuPics[j + (i ? 7 : 1)]);
                return (
                  <Link
                    key={url}
                    to={url}
                    onMouseEnter={preview}
                    onFocus={preview}
                    onClick={close}
                  >
                    {title}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        <Action to="/reservations" onClick={close}>
          Estimer un séjour
        </Action>
      </nav>
    </Modal>
  );
}

export function Footer() {
  const home = useLocation().pathname.replace(/\/+$/, "") === "";
  return (
    <footer>
      <div>
        <Link to="/" aria-label="Accueil Camping Les Manades">
          <Sun />
          <Logo />
        </Link>
        <span className="label">
          {siteInfo.address}
          <br />
          {siteInfo.city}
          <br />
          <a href={siteInfo.phoneHref}>{siteInfo.phone}</a>
        </span>
      </div>
      <nav>
        {Object.entries(routes)
          .slice(1)
          .map(([url, title]) => (
            <Link key={url} to={url}>
              {title}
            </Link>
          ))}
      </nav>
      <div className="footnote">
        <span>
          {siteInfo.name} {siteInfo.stars} · {siteInfo.season} ·{" "}
          <a href={"mailto:" + siteInfo.email}>{siteInfo.email}</a>
        </span>
        <button
          onClick={() => {
            const behavior = matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth";
            if (home) {
              document
                .getElementById("h-stage")
                ?.scrollTo({ left: 0, behavior });
            } else {
              window.scrollTo({ top: 0, behavior });
            }
          }}
        >
          {home ? (
            <>
              <Arrow deg={180} /> Retour au début
            </>
          ) : (
            <>
              Haut de page <Arrow deg={-90} />
            </>
          )}
        </button>
      </div>
    </footer>
  );
}

export function Intro({ kicker, title, children }) {
  return (
    <div className="intro wrap">
      <span className="label">{kicker}</span>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

export function Spread({ pic, title, kicker, children, reverse = false, id }) {
  return (
    <section id={id} className={"spread wrap " + (reverse ? "reverse" : "")}>
      <Photo id={pic} />
      <div>
        <span className="label">{kicker}</span>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Banner({ pic, title, kicker, children, className = "" }) {
  return (
    <section className={"banner " + className}>
      <Photo id={pic} eager />
      <div>
        <span className="label">{kicker}</span>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
