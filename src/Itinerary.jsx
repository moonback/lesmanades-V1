import React, { createContext, useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { rooms, extras, guides, euro } from "./data";
import { Action, Arrow, Photo } from "./ui";

export const choices = [
  ...rooms.map((r) => ({
    id: r.slug,
    title: r.name,
    pic: r.photos[0],
    url: r.url,
    group: "Hébergement",
    line: r.feature + " · dès " + euro(r.rate) + " / nuit",
  })),
  ...extras.map((e, i) => ({
    ...e,
    group: i < 3 ? "Sorties" : i === 3 ? "Pratique" : "Bar & table",
    line: e.time + " · " + euro(e.price),
    url: i < 3 ? "/experiences" : i === 3 ? "/contact" : "/dining#dinner",
  })),
  {
    id: "piscines",
    title: "3 piscines & toboggans",
    group: "Loisirs",
    line: "Ouvert dès mai · Accès inclus",
    url: "/wellness",
    pic: "aquatic",
  },
  {
    id: "bar",
    title: "Bar & buvette",
    group: "Bar & table",
    line: "Ouvert dès mai · Soirées conviviales",
    url: "/dining#bar",
    pic: "terrace",
  },
  {
    id: "petanque",
    title: "Terrain de pétanque",
    group: "Loisirs",
    line: "Accès libre près du bar",
    url: "/dining#petanque",
    pic: "terrace-left",
  },
  {
    id: "aire-jeux",
    title: "Aire de jeux (2–12 ans)",
    group: "Loisirs",
    line: "Sécurisée · Accès libre",
    url: "/beach",
    pic: "map-pitches",
  },
  ...guides.map((g) => ({ ...g, group: "Découvrir", id: g.slug })),
];

const groups = [
  "Hébergement",
  "Loisirs",
  "Bar & table",
  "Sorties",
  "Découvrir",
  "Pratique",
];
const context = createContext();
const byId = (id) => choices.find((c) => c.id === id);
const key = "lesmanades.itinerary.v1";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved))
      return saved.filter(
        (v, i) =>
          v &&
          byId(v.id) &&
          Number.isInteger(v.day) &&
          v.day > 0 &&
          v.day <= 30 &&
          saved.findIndex((s) => s?.id === v.id) === i,
      );
  } catch {}
  return [];
}

export function Planner({ children }) {
  const [items, set] = useState(load),
    [temporary, flag] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      flag(true);
    }
  }, [items]);
  const list = items
    .map((v, idx) => ({ ...byId(v.id), ...v, idx }))
    .sort((a, b) =>
      a.group === "Hébergement"
        ? -1
        : b.group === "Hébergement"
          ? 1
          : a.day - b.day,
    );
  function toggle(id) {
    if (list.some((v) => v.id === id)) set(items.filter((v) => v.id !== id));
    else
      set([
        ...items.filter(
          (v) =>
            byId(id).group !== "Hébergement" ||
            byId(v.id).group !== "Hébergement",
        ),
        { id, day: 1 },
      ]);
  }
  function schedule(item, day) {
    set(items.map((c) => (c.id === item.id ? { ...c, day } : c)));
  }
  function move(a, b) {
    const copy = [...items];
    [copy[a.idx], copy[b.idx]] = [copy[b.idx], copy[a.idx]];
    set(copy);
  }
  return (
    <context.Provider value={{ list, toggle, schedule, move, temporary }}>
      {children}
    </context.Provider>
  );
}

function Ribbon({ filled }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 26"
      width="18"
      height="22"
      stroke="currentColor"
      strokeWidth="1.45"
      fill={filled ? "currentColor" : "none"}
    >
      <path d="M4 2h14v21l-7-5-7 5Z" />
    </svg>
  );
}

export function PlannerLink() {
  const { list } = useContext(context);
  return (
    <Link
      to="/itinerary"
      aria-label={"Votre séjour, " + list.length + " enregistré"}
      className="label mydays"
      title="Votre séjour"
    >
      <Ribbon filled={!!list.length} />
      <span>Séjour</span>
      {list.length > 0 && <b>{list.length}</b>}
    </Link>
  );
}

export function Save({ id, compact = false }) {
  const { list, toggle } = useContext(context);
  const item = byId(id);
  if (!item) return null;
  const saved = list.some((v) => v.id === id);
  const replace =
    !saved &&
    item.group === "Hébergement" &&
    list.some((v) => v.group === "Hébergement");
  return (
    <button
      className={"save " + (compact ? "compact" : "")}
      aria-pressed={saved}
      aria-label={
        (saved
          ? "Retirer "
          : replace
            ? "Remplacer l'hébergement par "
            : "Garder ") + item.title
      }
      onClick={() => toggle(id)}
    >
      <Ribbon filled={saved} />
      {!compact &&
        (saved ? "Enregistré" : replace ? "Remplacer" : "Ajouter au carnet")}
    </button>
  );
}

export function Itinerary() {
  const { list, schedule, move, temporary } = useContext(context);
  const [busy, working] = useState(false),
    [failed, warn] = useState(false);
  const qs = new URLSearchParams({ plan: "1" });
  for (const c of list)
    qs.append(
      c.group === "Hébergement" ? "room" : c.price ? "add" : "visit",
      c.id,
    );
  const amount = list.reduce((s, v) => s + (v.price || 0), 0);
  async function download() {
    working(true);
    warn(false);
    try {
      const { makePDF } = await import("./postcard");
      await makePDF(list);
    } catch {
      warn(true);
    } finally {
      working(false);
    }
  }
  return (
    <section className="itinerary">
      <div className="ed-s2-head">
        <div className="ed-folio-sm">
          Les Manades
          <br />
          Carnet de séjour
        </div>
        <div className="ed-s2-title">
          <h1 className="ed-display">Votre séjour en Camargue</h1>
        </div>
        <div className="ed-num">{String(list.length).padStart(2, "0")}</div>
      </div>
      <div className="ed-meta">
        <span>
          Sélection<strong>{list.length} élément(s)</strong>
        </span>
        <span>
          Options tarifées<strong>{euro(amount)}</strong>
        </span>
        <span>
          Sauvegarde<strong>{temporary ? "Session seule" : "Sur cet appareil"}</strong>
        </span>
        <span>
          Programme<strong>Modifiable librement</strong>
        </span>
      </div>
      <div className="bookgrid">
        <div>
          {!list.length && (
            <div className="blank">
              <Photo id="cover" alt="Camping Les Manades en Camargue" />
              <h3>Comment composer vos vacances ?</h3>
              <p>
                Cliquez sur le ruban à côté d'un mobil-home, d'un emplacement,
                d'une sortie ou d'un guide d'Arles, ou choisissez directement
                dans la liste ci-contre.
              </p>
            </div>
          )}
          {list.map((item, i) => (
            <React.Fragment key={item.id}>
              {(i === 0 ||
                list[i - 1]?.day !== item.day ||
                list[i - 1]?.group === "Hébergement") && (
                <h3>
                  {item.group === "Hébergement"
                    ? "Hébergement choisi"
                    : "Jour " + item.day}
                </h3>
              )}
              <div className="planLine">
                <Link to={item.url}>
                  <Photo id={item.pic} alt={item.title} />
                </Link>
                <div>
                  <Link to={item.url}>
                    <h3>{item.title}</h3>
                  </Link>
                  <small>{item.line}</small>
                  {item.group !== "Hébergement" && (
                    <div className="arrange">
                      <select
                        aria-label={"Jour pour " + item.title}
                        value={item.day}
                        onChange={(e) => schedule(item, +e.target.value)}
                      >
                        {Array.from({ length: 30 }, (_, j) => (
                          <option key={j} value={j + 1}>
                            Jour {j + 1}
                          </option>
                        ))}
                      </select>
                      {[-1, 1].map((d) => (
                        <button
                          key={d}
                          disabled={
                            list[i + d]?.day !== item.day ||
                            list[i + d]?.group === "Hébergement"
                          }
                          aria-label={
                            (d < 0 ? "Monter " : "Descendre ") + item.title
                          }
                          onClick={() => move(item, list[i + d])}
                        >
                          <Arrow deg={d * 90} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <Save compact id={item.id} />
              </div>
            </React.Fragment>
          ))}
          {list.length > 0 && (
            <div className="export">
              <div className="row">
                <h3>Options tarifées</h3>
                <h3>{euro(amount)}</h3>
              </div>
              <p>
                Les loisirs inclus et idées de balades restent dans votre carnet
                personnel. Horaires à confirmer à la réception à votre arrivée.
              </p>
              <Action solid to={"/reservations?" + qs}>
                Estimer ce séjour
              </Action>
              <button className="text" disabled={busy} onClick={download}>
                {busy ? "Création…" : "Télécharger le carnet PDF"}
              </button>
              {failed && (
                <p role="alert">
                  Impossible de créer le PDF.{" "}
                  <button className="text" onClick={() => window.print()}>
                    Imprimer cette page
                  </button>
                </p>
              )}
            </div>
          )}
        </div>
        <aside>
          <h3>Idées à ajouter</h3>
          <p>Touchez un ruban pour ajouter ou retirer un élément.</p>
          {groups.map((group) => (
            <div className="ed-open-block" key={group}>
              <div className="ed-open-title">{group}</div>
              {choices
                .filter((c) => c.group === group)
                .map((c) => (
                  <div className="row" key={c.id}>
                    <Link to={c.url}>
                      {c.title}
                      {c.price ? " · " + euro(c.price) : ""}
                    </Link>
                    <Save compact id={c.id} />
                  </div>
                ))}
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

export function VisitSummary({ q, length }) {
  const { list } = useContext(context);
  if (!q.has("plan")) return null;
  const visits = q
    .getAll("visit")
    .map(byId)
    .filter((c) => c && !c.price && c.group !== "Hébergement");
  const tooLong = length && list.some((c) => c.day > length + 1);
  return (
    <div className="visit">
      <Link className="text" to="/itinerary">
        Votre carnet
      </Link>
      {visits.length > 0 && (
        <p>Envies notées · {visits.map((v) => v.title).join(", ")}</p>
      )}
      {!!tooLong && (
        <p>
          Certaines idées dépassent la durée choisie. Ajustez vos jours dans le
          carnet.
        </p>
      )}
    </div>
  );
}
