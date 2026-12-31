import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Photo, Action, num, src } from "./ui";
import { routes, rooms } from "./data";

export function Estate({ stops }) {
  const [n, set] = useState(0),
    [night, light] = useState(false),
    [zoom, scale] = useState(1);
  const [pos, pan] = useState([0, 0]);
  const drag = useRef(null);
  const [title, x, y, pic, copy, url] = stops[n];
  function clamp(offset, z) {
    return offset.map((v) =>
      Math.max(-50 * (z - 1), Math.min(50 * (z - 1), v)),
    );
  }
  function focus(z, index = n) {
    const [_, tx, ty] = stops[index];
    scale(z);
    pan(clamp([(50 - tx) * z, (50 - ty) * z], z));
  }
  function pick(i) {
    set(i);
    focus(zoom, i);
  }
  function begin(e) {
    if (zoom === 1 || e.target.closest("button")) return;
    const { width, height } = e.currentTarget.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, width, height, pos };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("dragging");
  }
  function move(e) {
    const d = drag.current;
    if (!d) return;
    pan(
      clamp(
        [
          d.pos[0] + (100 * (e.clientX - d.x)) / d.width,
          d.pos[1] + (100 * (e.clientY - d.y)) / d.height,
        ],
        zoom,
      ),
    );
  }
  function finish(e) {
    drag.current = null;
    e.currentTarget.classList.remove("dragging");
  }
  return (
    <section className={"map " + (night ? "afterDark" : "")}>
      <section className="ed-s2-head">
        <div className="ed-folio-sm">
          Plan du domaine
          <br />
          Six repères
        </div>
        <div className="ed-s2-title">
          <h1 className="ed-display">Explorer Les Manades</h1>
        </div>
        <div className="ed-num">{num(n + 1)}</div>
      </section>
      <section className="ed-meta">
        <span>
          Repère actif<strong>{title}</strong>
        </span>
        <span>
          Ambiance<strong>{night ? "Soirée étoilée" : "Plein jour"}</strong>
        </span>
        <span>
          Zoom<strong>{100 * zoom}%</strong>
        </span>
        <span>
          Index<strong>{num(n + 1)} sur 06</strong>
        </span>
      </section>
      <div>
        <div className="mapSide">
          <div className="row maptools">
            <button className="label" onClick={() => light(!night)}>
              {night ? "☼  Plein jour" : "☾  À la nuit"}
            </button>
            <span>
              <button
                onClick={() => focus(zoom - 0.5)}
                disabled={zoom === 1}
                aria-label="Dézoomer le plan"
              >
                −
              </button>
              <button onClick={() => focus(1)} aria-label="Réinitialiser le zoom">
                {100 * zoom}%
              </button>
              <button
                onClick={() => focus(zoom + 0.5)}
                disabled={zoom >= 3}
                aria-label="Zoomer le plan"
              >
                +
              </button>
            </span>
          </div>
          <div
            className={"viewport " + (zoom > 1 ? "zoomed" : "")}
            onPointerDown={begin}
            onPointerMove={move}
            onLostPointerCapture={finish}
            onPointerCancel={finish}
            onPointerUp={finish}
          >
            <div
              className="drawing"
              style={{
                transform:
                  "translate(" +
                  pos[0] +
                  "%," +
                  pos[1] +
                  "%) scale(" +
                  zoom +
                  ")",
                "--inverse": 1 / zoom,
              }}
            >
              <img
                draggable="false"
                src={src("map")}
                alt="Plan illustré du Camping Les Manades : accueil, trois piscines avec toboggans, mobil-homes, emplacements nus, bar-restaurant, pétanque et marais de Camargue"
              />
              <img
                draggable="false"
                className="nocturne"
                src={src("night")}
                alt=""
                style={{ objectFit: "cover", height: "100%" }}
              />
              <svg
                className="lights"
                viewBox="0 0 1536 1024"
                aria-hidden="true"
              >
                <g className="lanterns">
                  {[
                    [430, 205],
                    [798, 368],
                    [1106, 246],
                    [276, 522],
                    [1044, 574],
                  ].map(([cx, cy]) => (
                    <circle key={cx} cx={cx} cy={cy} r="20" fill="#ffd88a" />
                  ))}
                </g>
                {n !== 0 && (
                  <path
                    key={n}
                    className="footpath"
                    d={
                      [
                        "",
                        "M430 220 Q600 280 798 370",
                        "M430 220 Q760 190 1106 246",
                        "M430 220 Q340 340 276 520",
                        "M430 220 Q740 430 1044 574",
                        "M430 220 Q560 610 830 820",
                      ][n]
                    }
                  />
                )}
              </svg>
              {stops.map(([name, px, py], i) => (
                <button
                  style={{ left: px + "%", top: py + "%" }}
                  key={name}
                  aria-label={name}
                  aria-pressed={n === i}
                  onClick={() => pick(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="stop" aria-live="polite">
          <Photo id={pic} key={pic} eager alt={title} />
          <span className="label">{num(n + 1)} / 06</span>
          <h3>{title}</h3>
          <p>{copy}</p>
          {n === 3 && (
            <div className="ed-open-block">
              <div className="ed-open-title">Nos hébergements & emplacements</div>
              <div className="roomList">
                {rooms.map((r) => (
                  <Link key={r.slug} to={r.url}>
                    {r.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <Action to={url}>{routes[url]}</Action>
        </div>
      </div>
      <div className="filters">
        {stops.map(([name], i) => (
          <button key={name} aria-pressed={n === i} onClick={() => pick(i)}>
            {i + 1}. {name}
          </button>
        ))}
      </div>
    </section>
  );
}
