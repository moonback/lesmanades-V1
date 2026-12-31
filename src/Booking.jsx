import { VisitSummary } from "./Itinerary";
import React, { useEffect, useState } from "react";
import { useSearchParams, useLocation, Link } from "react-router-dom";
import { stay, plus, iso, today, date, nights } from "./stay";
import { euro, extras, siteInfo } from "./data";
import { Arrow, Action, Photo } from "./ui";

function Calendar({ s, update }) {
  const [month, show] = useState(
    () => (s.start || today()).slice(0, 7) + "-01",
  );
  const shift = (n) => {
    const d = new Date(month);
    d.setUTCMonth(d.getUTCMonth() + n);
    return iso(d);
  };
  const last = plus(today(), 730),
    first = today(),
    offset = (new Date(month).getUTCDay() + 6) % 7;
  const { start, end } = s;
  const choose = (d) =>
    !start || end || d <= start
      ? update({ in: d, out: "", step: "" })
      : update({ out: d, step: "" });
  return (
    <div className="calendar">
      <div className="row">
        <button
          disabled={month <= first}
          aria-label="Mois précédent"
          onClick={() => show(shift(-1))}
        >
          <Arrow deg={180} />
        </button>
        <h3 aria-live="polite">
          {date(month, { month: "long", year: "numeric" })}
        </h3>
        <button
          disabled={shift(1) > last}
          aria-label="Mois suivant"
          onClick={() => show(shift(1))}
        >
          <Arrow />
        </button>
      </div>
      <div className="days">
        {["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"].map((v) => (
          <span key={v}>{v}</span>
        ))}
        {Array.from({ length: nights(month, shift(1)) }, (_, i) => {
          const d = plus(month, i);
          return (
            <button
              key={d}
              type="button"
              style={i === 0 ? { gridColumn: offset + 1 } : {}}
              disabled={
                d < first || d > last || (d === last && (!start || !!end))
              }
              aria-label={date(d)}
              aria-pressed={d === start || d === end}
              className={d > start && d < end ? "between" : ""}
              onClick={() => choose(d)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className="row">
        <small aria-live="polite">
          {!start
            ? "Choisissez la date d'arrivée"
            : !end
              ? "Choisissez la date de départ"
              : s.length + " nuit" + (s.length === 1 ? "" : "s")}
        </small>
        <button className="text" onClick={() => update({ in: "", out: "" })}>
          Effacer
        </button>
      </div>
    </div>
  );
}

function Counter({ label, value, min, limit, set }) {
  return (
    <div className="row counter">
      <span>{label}</span>
      <button
        aria-label={"Diminuer " + label}
        onClick={() => set(value - 1)}
        disabled={value <= min}
      >
        −
      </button>
      {value}
      <button
        aria-label={"Augmenter " + label}
        disabled={value >= limit}
        onClick={() => set(value + 1)}
      >
        +
      </button>
    </div>
  );
}

export function Booking() {
  const [q, change] = useSearchParams(),
    s = stay(q);
  const {
    start,
    end,
    length,
    offer,
    guests,
    room,
    selected,
    total,
    options,
    adults,
    kids,
  } = s;
  const [details, setDetails] = useState({ name: "", email: "" });
  const receipt = useLocation().state?.receipt;
  const requested = Number(q.get("step"));
  const maxStage = !s.ready ? 0 : !room?.available ? 1 : receipt ? 4 : 3;
  const stage =
    Number.isInteger(requested) && requested > 0
      ? Math.min(maxStage, requested)
      : 0;
  const update = (values, replace = true) => {
    const p = new URLSearchParams(q);
    for (const [k, v] of Object.entries(values)) {
      p.delete(k);
      if (Array.isArray(v)) v.forEach((id) => p.append(k, id));
      else if (v) p.set(k, v);
    }
    change(p, { replace });
  };
  function go(n, values = {}) {
    update({ ...values, step: n }, false);
  }
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".booking h1")?.focus({ preventScroll: true });
  }, [stage]);
  function toggle(id) {
    update({
      add: selected.some((x) => x.id === id)
        ? q.getAll("add").filter((x) => x !== id)
        : [...q.getAll("add"), id],
    });
  }
  function confirm(e) {
    e.preventDefault();
    if (!details.name.trim() || !s.ready || !room.available || receipt) return;
    const complete = new URLSearchParams(q);
    complete.set("step", "4");
    change(complete, {
      replace: true,
      state: { receipt: "LM–" + crypto.randomUUID().slice(0, 8).toUpperCase() },
    });
  }
  const order = room ? [room, ...options.filter((r) => r !== room)] : options;
  const party =
    adults +
    " adulte" +
    (adults > 1 ? "s" : "") +
    (kids ? " · " + kids + (kids === 1 ? " enfant" : " enfants") : "");
  const mailBody = room
    ? `Bonjour Camping Les Manades,\n\nJe souhaite confirmer la disponibilité pour :\n- Hébergement : ${room.name}\n- Dates : du ${date(start)} au ${date(end)} (${length} nuits)\n- Personnes : ${party}\n- Estimation indicative : ${euro(total)}\n- Nom : ${details.name}\n- E-mail : ${details.email}\n\nMerci !`
    : "";

  return (
    <section className="booking" data-stage={stage}>
      <div className="ed-s2-head">
        <div className="ed-folio-sm">
          Estimer un séjour
          <br />
          Les Manades
        </div>
        <div className="ed-s2-title">
          <h1 className="ed-display" tabIndex={-1}>
            {
              [
                "Préparer mon séjour",
                "Choisir mon hébergement",
                "Ajouter une envie",
                "Vos coordonnées",
                details.name
                  ? "À bientôt, " + details.name.trim().split(" ")[0]
                  : "À bientôt",
              ][stage]
            }
          </h1>
        </div>
        <div className="ed-num">{String(stage + 1).padStart(2, "0")}</div>
      </div>
      <div className="ed-meta">
        <span>
          Étape<strong>{stage + 1} sur 5</strong>
        </span>
        <span>
          Voyageurs<strong>{party}</strong>
        </span>
        <span>
          Dates
          <strong>
            {start && end ? date(start) + " – " + date(end) : "À choisir"}
          </strong>
        </span>
        <span>
          Estimation<strong>{total ? euro(total) : "Indicative"}</strong>
        </span>
      </div>
      {stage < 4 && (
        <nav>
          {["Dates", "Hébergements", "Options", "Récapitulatif"].map(
            (title, i) => (
              <button
                className="label"
                key={title}
                aria-current={stage === i ? "step" : undefined}
                disabled={i >= stage}
                onClick={() => go(i)}
              >
                {i + 1}. {title}
              </button>
            ),
          )}
        </nav>
      )}
      <div className="bookgrid">
        <div>
          {stage === 0 && (
            <>
              {offer && (
                <div className="offer">
                  <div className="row">
                    <h3>{offer.name}</h3>
                    <button
                      className="text"
                      onClick={() => update({ offer: "" })}
                    >
                      Retirer
                    </button>
                  </div>
                  <p>{offer.copy}</p>
                </div>
              )}
              <div className="datepair">
                {[start, end].map((d, i) => (
                  <div key={i}>
                    <span className="label">{i ? "Départ" : "Arrivée"}</span>
                    {d ? date(d) : "Choisir une date"}
                  </div>
                ))}
              </div>
              <Calendar s={s} update={update} />
              {end && !s.ready && (
                <p role="alert">
                  {!s.party
                    ? "Vérifiez le nombre de voyageurs (max. 6 personnes par hébergement)."
                    : length > 30
                      ? "Les estimations en ligne vont jusqu'à 30 nuits."
                      : "Cette offre demande un minimum de " +
                        s.min +
                        " nuits. Allongez vos dates ou retirez l'offre."}
                </p>
              )}
              <div className="mobileParty">
                <Party {...{ s, update }} />
              </div>
              <Action solid disabled={!s.ready} onClick={() => go(1)}>
                Voir les hébergements
              </Action>
            </>
          )}
          {stage === 1 && (
            <>
              {room && !room.available && (
                <p role="status">
                  {room.name} accueille jusqu'à {room.max} personnes. Choisissez
                  une autre formule (ex. Mobil-Home Famille 6 pers.) ou ajustez
                  vos dates.
                </p>
              )}
              {!order.some((r) => r.available) ? (
                <>
                  <h3>Aucun hébergement pour cette recherche</h3>
                  <p>
                    Notre plus grand mobil-home (Famille) accueille jusqu'à 6
                    personnes. Pour les groupes plus nombreux, contactez
                    directement la réception.
                  </p>
                  <Action onClick={() => go(0)}>Modifier les dates</Action>{" "}
                  <Action to="/contact">Contacter l'accueil</Action>
                </>
              ) : (
                order
                  .filter((r) => r.available)
                  .map((r) => (
                    <article className="result" key={r.slug}>
                      <Link to={r.url}>
                        <Photo id={r.photos[0]} alt={r.name} />
                      </Link>
                      <div>
                        <h3>
                          <Link to={r.url}>{r.name}</Link>
                        </h3>
                        <small>
                          {r.size} m² · Jusqu'à {r.max} pers. · {r.feature}
                        </small>
                        <p>
                          {euro(r.amount)} indicatif pour {length}{" "}
                          {length === 1 ? "nuit" : "nuits"}
                        </p>
                        <Action onClick={() => go(2, { room: r.slug })}>
                          Choisir
                        </Action>
                      </div>
                    </article>
                  ))
              )}
            </>
          )}
          {stage === 2 && (
            <>
              <div className="row">
                <p>Options facultatives pour enrichir votre séjour.</p>
                <Action onClick={() => go(3)}>Continuer</Action>
              </div>
              {extras.map((x) => (
                <article className="result" key={x.id}>
                  <Photo id={x.pic} alt={x.title} />
                  <div>
                    <h3>{x.title}</h3>
                    <small>
                      {x.time} ·{" "}
                      {s.price(x) ? euro(x.price) : "Inclus avec l'offre"}
                    </small>
                    <p className="ed-extra-copy">{x.copy}</p>
                    {s.price(x) > 0 && (
                      <button
                        className="text"
                        aria-pressed={selected.includes(x)}
                        onClick={() => toggle(x.id)}
                      >
                        {selected.includes(x) ? "Retirer" : "Ajouter"}
                      </button>
                    )}
                  </div>
                </article>
              ))}
              <Action solid onClick={() => go(3)}>
                Voir le récapitulatif
              </Action>
            </>
          )}
          {stage === 3 && (
            <form onSubmit={confirm}>
              <h3>Vos coordonnées</h3>
              <p>
                Cette estimation est indicative et ne prélève aucun paiement.
                Vous pourrez ensuite envoyer votre demande directement à{" "}
                {siteInfo.email} ou appeler le {siteInfo.phone}.
              </p>
              <label>
                Nom complet
                <input
                  required
                  autoComplete="off"
                  maxLength="70"
                  pattern=".*\S.*"
                  value={details.name}
                  onChange={(e) =>
                    setDetails({ ...details, name: e.target.value })
                  }
                />
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  required
                  autoComplete="off"
                  value={details.email}
                  onChange={(e) =>
                    setDetails({ ...details, email: e.target.value })
                  }
                />
              </label>
              <p>
                {siteInfo.checkinRental}
                <br />
                {siteInfo.checkinPitch}
                <br />
                Chèques-Vacances ANCV acceptés · Ouvert {siteInfo.season.toLowerCase()}
              </p>
              <Action solid type="submit">
                Générer mon récapitulatif
              </Action>
            </form>
          )}
          {stage === 4 && (
            <div className="receipt" role="status">
              <h3>Estimation prête</h3>
              <p>Référence indicative : {receipt}</p>
              <p>
                Pour confirmer les disponibilités et réserver officiellement,
                contactez la réception du Camping Les Manades par téléphone ou
                par e-mail.
              </p>
              <div className="ed-actions" style={{ justifyContent: "center" }}>
                <a
                  className="label solid"
                  href={
                    "mailto:" +
                    siteInfo.email +
                    "?subject=" +
                    encodeURIComponent(
                      "Demande de réservation — " + receipt,
                    ) +
                    "&body=" +
                    encodeURIComponent(mailBody)
                  }
                >
                  Envoyer par e-mail
                </a>
                <a className="label action" href={siteInfo.phoneHref}>
                  {siteInfo.phone}
                </a>
              </div>
              <br />
              <button className="text" onClick={() => window.print()}>
                Imprimer / PDF
              </button>
              <br />
              <Action to="/">Retour à l'accueil</Action>
            </div>
          )}
        </div>
        <aside key={stage}>
          <VisitSummary q={q} length={length} />
          {stage === 0 ? (
            <>
              <div className="desktopParty">
                <Party {...{ s, update }} />
              </div>
              <Photo id={room?.photos[0] || "lodge"} alt={room?.name || "Mobil-home aux Manades"} />
              {room && (
                <>
                  <h3>{room.name}</h3>
                  <p>
                    {room.size} m² · Jusqu'à {room.max} pers.
                    <br />
                    Dès {euro(room.rate)} / nuit
                  </p>
                </>
              )}
              <small>
                Tarifs indicatifs variables selon la saison (basse, moyenne,
                haute saison et Férias d'Arles). Ouvert {siteInfo.season.toLowerCase()}.
              </small>
            </>
          ) : (
            <>
              <div className="row">
                <h3>Votre estimation</h3>
                {stage < 4 && (
                  <button className="text" onClick={() => go(0)}>
                    Modifier
                  </button>
                )}
              </div>
              <p>
                {date(start)} – {date(end)}
                <br />
                {party} · {length} {length === 1 ? "nuit" : "nuits"}
              </p>
              {offer && <p>{offer.name}</p>}
              {stage >= 2 && (
                <>
                  <Photo id={room.photos[0]} alt={room.name} />
                  <div className="row">
                    <span>{room.name}</span>
                    <span>{euro(room.base)}</span>
                  </div>
                  <div className="ed-open-block ed-open-compact">
                    <div className="ed-open-title">Détail par nuit (indicatif)</div>
                    {room.fees.map((n, i) => (
                      <div className="row" key={i}>
                        {date(plus(start, i))} <span>{euro(n)}</span>
                      </div>
                    ))}
                  </div>
                  {room.discount > 0 && (
                    <div className="row">
                      Remise offre <span>−{euro(room.discount)}</span>
                    </div>
                  )}
                  {selected.map((x) => (
                    <div className="row" key={x.id}>
                      {x.title}
                      <span>{s.price(x) ? euro(x.price) : "Inclus"}</span>
                    </div>
                  ))}
                  <h3 className="row total" aria-live="polite">
                    Total indicatif{" "}
                    <span key={total} className="figure-in">
                      {euro(total)}
                    </span>
                  </h3>
                  <small>
                    À confirmer avec l'accueil : {siteInfo.phone}
                  </small>
                </>
              )}
              {stage === 1 &&
                selected.map((x) => (
                  <p key={x.id}>
                    {x.title} · {s.price(x) ? euro(x.price) : "Inclus"}
                  </p>
                ))}
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

function Party({ s, update }) {
  return (
    <div className="party">
      <h3>Voyageurs</h3>
      <Counter
        label="Adultes"
        min={1}
        limit={6 - s.kids}
        value={s.adults}
        set={(adults) => update({ adults })}
      />
      <Counter
        label="Enfants"
        min={0}
        limit={6 - s.adults}
        value={s.kids}
        set={(kids) => update({ kids })}
      />
    </div>
  );
}
