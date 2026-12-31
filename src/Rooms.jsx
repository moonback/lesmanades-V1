import { Save } from "./Itinerary";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Action, Photo, Viewer, Modal, Controls, num } from "./ui";
import { rooms, euro } from "./data";
import { today, plus, stay } from "./stay";

export function Rooms() {
  const [filter, set] = useState("Tous");
  const visible = rooms.filter(
    (r) =>
      filter === "Tous" ||
      filter === r.type ||
      (filter === "6 personnes" && r.max >= 6),
  );
  const [hovered, setHovered] = useState(rooms[0].slug);
  const preview = visible.find((r) => r.slug === hovered) || visible[0];

  return (
    <div className="ed-page">
      <div className="ed-dir">
        <aside className="ed-dir-rail">
          <div>
            <div className="ed-folio">Les Manades</div>
            <div className="ed-folio">Hébergements</div>
          </div>
          <div
            className="ed-dir-filters"
            role="group"
            aria-label="Filtrer les hébergements"
          >
            {["Tous", "Mobil-Homes", "Emplacements", "6 personnes"].map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
                {f}
              </button>
            ))}
          </div>
          <div className="ed-copy">
            <p>
              Quatre gammes de mobil-homes avec terrasse privative (Confort,
              Premium, Prestige jacuzzi et Famille 3 chambres), de grands
              emplacements nus de 100 à 150 m² avec eau et électricité, et une
              aire camping-car autonome ouverte 24h/24.
            </p>
          </div>
          {preview && (
            <Link to={preview.url} className="ed-dir-preview">
              <Photo
                key={preview.slug}
                id={preview.photos[0]}
                alt={preview.captions[0]}
                eager
              />
              <figcaption>
                {num(preview.i + 1)} · {preview.name} — {preview.view}
              </figcaption>
            </Link>
          )}
        </aside>

        <section className="ed-dir-list" aria-label="Liste des hébergements">
          {visible.map((r) => (
            <Link
              key={r.slug}
              to={r.url}
              className="ed-dir-row"
              onMouseEnter={() => setHovered(r.slug)}
              onFocus={() => setHovered(r.slug)}
            >
              <div>
                <span className="ed-dir-name">{r.name}</span>
                <span className="ed-dir-sub">
                  {r.size} m² · Jusqu'à {r.max} pers. · {r.feature} · Dès{" "}
                  {euro(r.rate)} / nuit
                </span>
              </div>
              <span className="ed-dir-index">{num(r.i + 1)}</span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}

function Plan({ r }) {
  const isPitch = r.type === "Emplacements";
  const hasJacuzzi = r.slug === "prestige";
  const threeBeds = r.slug === "famille";
  return (
    <svg
      viewBox="0 0 430 320"
      className="plan"
      role="img"
      aria-label={"Plan schématique : " + r.name}
    >
      <g stroke="currentColor" fill="none">
        {isPitch ? (
          <>
            <rect
              x="26"
              y="26"
              width="378"
              height="268"
              rx="10"
              strokeDasharray="6 4"
              strokeWidth="2.5"
            />
            <rect x="130" y="96" width="170" height="84" rx="14" strokeWidth="2.5" />
            <circle cx="76" cy="70" r="18" />
            <circle cx="358" cy="248" r="22" />
            <rect x="318" y="48" width="56" height="32" rx="4" />
          </>
        ) : (
          <>
            {hasJacuzzi && (
              <circle cx="92" cy="264" r="30" fill="#d0e3e2" strokeWidth="2.2" />
            )}
            <g strokeWidth="3.5">
              <path d="M22 24H408V216H22Z" />
              <path d="M148 24V216M282 24V216" />
              {threeBeds && <path d="M148 120H22" />}
            </g>
            <rect x="40" y="42" width="90" height="62" rx="4" />
            <rect x="302" y="42" width="88" height="62" rx="4" />
            <rect x="172" y="46" width="88" height="44" rx="4" />
            <path strokeDasharray="5 3" d="M22 216V298H408V216" />
          </>
        )}
      </g>
      <g fontSize="13" fill="currentColor" textAnchor="middle">
        {isPitch ? (
          <>
            <text x="215" y="144">
              {r.slug === "aire-camping-car" ? "Emplacement étape" : "Parcelle 100–150 m²"}
            </text>
            <text x="346" y="68">
              Eau / Élec.
            </text>
            <text x="215" y="254">
              Accès ombragé · Sanitaires PMR proches
            </text>
          </>
        ) : (
          <>
            <text x="85" y="156">
              {threeBeds ? "2 Chambres" : "Chambre"}
            </text>
            <text x="215" y="156">
              Séjour / Cuisine
            </text>
            <text x="345" y="156">
              Chambre parents
            </text>
            <text x={hasJacuzzi ? "265" : "215"} y="264">
              {hasJacuzzi ? "Terrasse bois & jacuzzi privatif" : "Terrasse privative en bois"}
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

export function Room({ r }) {
  const [i, set] = useState(0),
    [view, show] = useState(""),
    [arrival, a] = useState(""),
    [end, b] = useState("");
  const q = new URLSearchParams({
    room: r.slug,
    in: arrival,
    out: end,
    adults: 2,
  });
  const s = stay(q);
  const related = [1, 2, 3].map((n) => rooms[(r.i + n) % rooms.length]);

  const includedList =
    r.type === "Emplacements"
      ? [
          "Eau et électricité incluses",
          "Accès piscines chauffées & toboggans (dès mai)",
          "Sanitaires propres accessibles PMR",
          "Animaux acceptés (tenus en laisse)",
        ]
      : [
          "Accès 3 piscines dont 1 chauffée & toboggans (dès mai)",
          "Wi-Fi disponible & parking sur place",
          "Chèques-Vacances ANCV acceptés",
          "Arrivée dès 16h · Départ avant 12h",
        ];

  return (
    <div className="ed-page">
      <section className="ed-band ed-room-stage">
        <div className="ed-s2-head">
          <div className="ed-folio-sm">
            <Link to="/rooms">Hébergements</Link>
            <br />
            {r.type}
          </div>
          <div className="ed-s2-title">
            <h1 className="ed-display">{r.name}</h1>
          </div>
          <div className="ed-num">{num(r.i + 1)}</div>
        </div>

        <div className="ed-meta">
          <span>
            Surface<strong>{r.size} m²</strong>
          </span>
          <span>
            Capacité<strong>Jusqu'à {r.max} pers.</strong>
          </span>
          <span>
            Cadre<strong>{r.view}</strong>
          </span>
          <span>
            Tarif indicatif<strong>Dès {euro(r.rate)} / nuit</strong>
          </span>
        </div>

        <div className="ed-s2-stage">
          <div className="ed-s2-inset">
            <button
              aria-label={"Voir " + r.captions[1]}
              onClick={() => {
                set(1);
                show("photos");
              }}
            >
              <Photo id={r.photos[1]} alt={r.captions[1]} />
            </button>
          </div>

          <div className="ed-s2-copy ed-copy">
            <p>{r.line}</p>
            <p>{r.copy}</p>
            <p>
              {r.beds} · {r.feature}
            </p>
            <div className="ed-actions">
              <Action to="#availability">Estimer le séjour</Action>
              <Action onClick={() => show("plan")}>Voir l'agencement</Action>
              <Save id={r.slug} />
            </div>
          </div>

          <div className="ed-s2-hero">
            <section className="roomshow">
              <button
                className="openpic"
                aria-label="Ouvrir la galerie en plein écran"
                onClick={() => show("photos")}
              >
                <Photo key={i} id={r.photos[i]} alt={r.captions[i]} eager />
              </button>
              <div className="row">
                <button onClick={() => show("photos")} className="label">
                  ＋ Agrandir
                </button>
                <Controls i={i} count={3} change={set} />
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-s3-head">
          <div className="ed-folio-sm">Équipements</div>
          <h2 className="ed-h2">Confort & services</h2>
          <div className="ed-folio-sm">{r.level}</div>
        </div>

        <div className="ed-s3-top">
          <div className="ed-s3-wide">
            <button
              style={{ width: "100%", display: "block" }}
              onClick={() => {
                set(2);
                show("photos");
              }}
            >
              <Photo id={r.photos[2]} alt={r.captions[2]} />
            </button>
          </div>

          <div className="ed-s3-col1">
            <ul className="ed-room-list">
              {[r.feature, r.captions[1], r.beds, r.view].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="ed-s3-col2">
            <ul className="ed-room-list">
              {includedList.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="availability" className="ed-band">
        <div className="ed-avail">
          <div>
            <span className="ed-avail-rate">Dès {euro(r.rate)} / nuit</span>
            <h2 className="ed-h2">{r.name}</h2>
            <p role="status" style={{ marginTop: 18 }}>
              {s.ready
                ? s.room.available
                  ? "Estimation · " +
                    euro(s.total) +
                    " pour " +
                    s.length +
                    (s.length === 1 ? " nuit" : " nuits")
                  : "Capacité dépassée pour cette sélection."
                : "Choisissez vos dates pour obtenir une estimation indicative (2 adultes)."}
            </p>
          </div>
          <div className="ed-avail-controls">
            <div>
              <label>
                Arrivée
                <input
                  type="date"
                  min={today()}
                  max={plus(today(), 729)}
                  value={arrival}
                  onChange={(e) => {
                    a(e.target.value);
                    b("");
                  }}
                />
              </label>
              <label>
                Départ
                <input
                  type="date"
                  disabled={!s.start}
                  min={s.start ? plus(s.start, 1) : today()}
                  max={
                    s.start
                      ? [plus(s.start, 30), plus(today(), 730)].sort()[0]
                      : undefined
                  }
                  value={end}
                  onChange={(e) => b(e.target.value)}
                />
              </label>
            </div>
            <div className="ed-actions">
              <Action
                solid
                to={"/reservations?" + q + (s.ready ? "&step=1" : "")}
              >
                {s.ready && s.room.available
                  ? "Continuer l'estimation"
                  : "Estimer un séjour"}
              </Action>
            </div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-dir">
          <div className="ed-dir-rail" style={{ position: "static" }}>
            <div className="ed-folio">Autres formules</div>
            <div className="ed-actions">
              <Action to="/rooms">Voir les 6 formules</Action>
            </div>
          </div>
          <div className="ed-dir-list">
            {related.map((other) => (
              <Link key={other.slug} to={other.url} className="ed-dir-row">
                <div>
                  <span className="ed-dir-name">{other.name}</span>
                  <span className="ed-dir-sub">
                    {other.size} m² · Jusqu'à {other.max} pers. · {other.feature}{" "}
                    · Dès {euro(other.rate)} / nuit
                  </span>
                </div>
                <span className="ed-dir-index">{num(other.i + 1)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {view === "photos" && (
        <Viewer
          photos={r.photos}
          captions={r.captions}
          index={i}
          close={() => show("")}
        />
      )}
      {view === "plan" && (
        <Modal
          label="Agencement schématique"
          close={() => show("")}
          className="floor"
        >
          <h3>{r.name}</h3>
          <ExplorePlan r={r} />
          <small>
            {r.size} m² · {r.level} · Schéma indicatif non contractuel
          </small>
        </Modal>
      )}
    </div>
  );
}

function ExplorePlan({ r }) {
  const [area, select] = useState(0);
  const points = [
    [28, 32],
    [72, 32],
    [50, 78],
  ];
  return (
    <div className="planTour">
      <div className="planDrawing">
        <Plan r={r} />
        {r.captions.map((caption, n) => (
          <button
            key={caption}
            aria-label={caption}
            aria-pressed={area === n}
            onClick={() => select(n)}
            style={{ left: points[n][0] + "%", top: points[n][1] + "%" }}
          >
            {n + 1}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Photo key={area} id={r.photos[area]} eager alt={r.captions[area]} />
        <em>{r.captions[area]}</em>
      </div>
    </div>
  );
}
