import { Save } from "./Itinerary";
import { Estate } from "./Estate";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Photo, Action, Viewer, num } from "./ui";
import {
  rooms,
  extras,
  articles,
  guides,
  offers,
  euro,
  routes,
  siteInfo,
} from "./data";

export function Story() {
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s1-head">
          <div className="ed-folio">
            Le Domaine
            <br />
            Arles · Camargue
          </div>
          <h1 className="ed-display">Aux portes du delta</h1>
        </div>

        <div className="ed-meta">
          <span>
            Classement<strong>Camping 3 étoiles (★★★)</strong>
          </span>
          <span>
            Adresse<strong>Raphèle-lès-Arles · 13280</strong>
          </span>
          <span>
            Saison<strong>{siteInfo.season}</strong>
          </span>
          <span>
            Accès centre<strong>5 minutes d'Arles</strong>
          </span>
        </div>

        <div className="ed-s1-grid">
          <div className="ed-copy">
            <p>
              Installé au 4585 Route de la Crau à Raphèle-lès-Arles, le Camping
              Les Manades doit son nom aux élevages traditionnels de chevaux
              blancs et de taureaux qui façonnent la Camargue voisine.
            </p>
            <p>
              À seulement cinq minutes du centre historique d'Arles et au seuil
              du Parc naturel régional de Camargue, notre domaine accueille les
              familles, les couples et les voyageurs en camping-car dans une
              ambiance simple, chaleureuse et arborée.
            </p>
          </div>
          <div className="ed-triptych">
            <Photo id="cover" alt="Panorama du Camping Les Manades en Camargue" eager />
            <Photo id="aquatic" alt="Les trois piscines et toboggans" eager />
            <Photo id="lodge" alt="Mobil-home Prestige et sa terrasse bois" eager />
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-s3-head">
          <div className="ed-folio-sm">Nature & confort</div>
          <h2 className="ed-h2">L'esprit du camping</h2>
          <div className="ed-folio-sm">D'avril à octobre</div>
        </div>

        <div className="ed-s3-top">
          <div className="ed-s3-wide">
            <Photo id="map" alt="Vue d'ensemble du Camping Les Manades" />
          </div>
          <div className="ed-s3-col1 ed-copy">
            <p>
              Nos allées ombragées abritent quatre gammes de mobil-homes avec
              terrasse privative — Confort, Premium, Prestige avec jacuzzi
              privatif et Famille 3 chambres — ainsi que de grands emplacements
              nus de 100 à 150 m² raccordés à l'eau et à l'électricité.
            </p>
            <p>
              Les camping-caristes profitent en plus d'une aire de service
              autonome installée à l'entrée du camping, accessible 24h/24 et
              7j/7.
            </p>
          </div>
          <div className="ed-s3-col2 ed-copy">
            <p>
              Dès le mois de mai, la vie du camping s'organise autour des trois
              piscines (dont une chauffée) avec toboggans géants, du
              bar-restaurant convivial, du terrain de pétanque sablé et de
              l'aire de jeux sécurisée pour les enfants de 2 à 12 ans.
            </p>
            <p>
              Les animaux de compagnie sont les bienvenus (tenus en laisse,
              carnet de vaccination requis) et nous acceptons les Chèques-Vacances
              ANCV.
            </p>
          </div>
        </div>

        <div className="ed-s3-bottom">
          <div className="ed-s3-statement">
            <p className="ed-lead">
              Le calme provençal à cinq minutes des arènes d'Arles.
            </p>
            <p className="script">À très bientôt aux Manades</p>
            <div className="ed-actions">
              <Action to="/map">Voir le plan</Action>
              <Action to="/rooms">Nos hébergements</Action>
            </div>
          </div>
          <div className="ed-s3-square">
            <Photo id="cover-right" alt="Marais et chevaux blancs de Camargue" />
          </div>
        </div>
      </section>
    </div>
  );
}

const venues = [
  [
    "Le Bar & Buvette",
    "Ouvert dès mai · En journée et soirée",
    "terrace",
    "Le cœur animé des Manades à l'heure de l'apéritif. Boissons fraîches, glaces pour les enfants et verres partagés entre voisins sous les lampions.",
    [
      "Apéritifs provençaux et boissons fraîches",
      "Glaces et pause sucrée après la piscine",
      "Point de rendez-vous des soirées d'été",
    ],
    "bar",
    "Terrasse ombragée",
    "Ambiance conviviale",
    "terrace-right",
  ],
  [
    "Restauration & Snacking",
    "Ouvert dès mai · Soirées conviviales",
    "terrace-right",
    "Une cuisine généreuse et sans chichi pour prolonger la soirée sans reprendre la voiture : repas du soir, grillades, salades et snacking à emporter.",
    [
      "Plats du soir et spécialités de saison",
      "Snacking à déguster sur votre terrasse",
      "Tables familiales en plein air",
    ],
    "dinner",
    "Sous les platanes",
    "Sur place ou à emporter",
    "terrace",
  ],
  [
    "Terrain de Pétanque",
    "Accès libre toute la saison",
    "terrace-left",
    "Sablé et entretenu avec soin, le boulodrome jouxte directement la terrasse du bar. L'endroit incontournable pour des fins d'après-midi animées.",
    [
      "Terrain sablé à côté immédiat du bar",
      "Parties libres en famille ou entre amis",
      "Éclairé en soirée pour les dernières mènes",
    ],
    "petanque",
    "À côté du bar",
    "Accès inclus",
    "map-pitches",
  ],
];

export function Dining() {
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s1-head">
          <div className="ed-folio">
            Bar &<br />
            Restaurant
          </div>
          <h1 className="ed-display">Soirées d'été</h1>
        </div>

        <div className="ed-meta">
          <span>
            Ouverture<strong>Dès le mois de mai</strong>
          </span>
          <span>
            Formule<strong>Bar, restaurant & snacking</strong>
          </span>
          <span>
            Convivialité<strong>Terrain de pétanque attenant</strong>
          </span>
          <span>
            Animations<strong>Soirées ponctuelles en saison</strong>
          </span>
        </div>

        <div className="ed-s1-grid">
          <div className="ed-copy">
            <p>
              Aux Manades, les journées ensoleillées se prolongent naturellement
              au bar et au restaurant dès le mois de mai. Apéritifs entre amis,
              dîners conviviaux et parties de pétanque font battre le cœur du
              camping jusqu'à la nuit tombée.
            </p>
          </div>
          <div className="ed-triptych">
            <Photo id="terrace" alt="Terrasse du bar-restaurant illuminée" eager />
            <Photo id="terrace-left" alt="Terrain de pétanque au crépuscule" eager />
            <Photo id="terrace-right" alt="Tables estivales sous les lampions" eager />
          </div>
        </div>
      </section>

      {venues.map(
        ([title, time, pic, copy, menu, id, setting, note, insetPic], idx) => (
          <section id={id} key={id} className="ed-band">
            <div className="ed-s2-head">
              <div className="ed-folio-sm">
                Bar & Restaurant
                <br />
                {setting}
              </div>
              <div className="ed-s2-title">
                <h2 className="ed-h2">{title}</h2>
              </div>
              <div className="ed-num">{num(idx + 1)}</div>
            </div>

            <div className="ed-meta">
              <span>
                Période<strong>{time}</strong>
              </span>
              <span>
                Cadre<strong>{setting}</strong>
              </span>
              <span>
                Accès<strong>{note}</strong>
              </span>
              <span>
                Repère<strong>{num(idx + 1)}</strong>
              </span>
            </div>

            <div className="ed-s2-stage">
              <div className="ed-s2-inset">
                <Photo id={insetPic} alt={title} />
              </div>
              <div className="ed-s2-copy ed-copy">
                <p>{copy}</p>
                <div className="ed-open-block">
                  <div className="ed-open-title">Sur place</div>
                  {menu.map((v) => (
                    <p key={v}>{v}</p>
                  ))}
                </div>
                <div className="ed-actions">
                  <Action to="/contact?subject=Bar%20et%20restaurant">
                    Se renseigner
                  </Action>
                  <Save id={id === "petanque" ? "petanque" : id === "bar" ? "bar" : "table"} />
                </div>
              </div>
              <div className="ed-s2-hero">
                <Photo id={pic} alt={title} />
              </div>
            </div>
          </section>
        ),
      )}
    </div>
  );
}

export function Wellness() {
  const highlights = [
    [
      "Trois bassins dont un chauffé",
      "L'espace aquatique réunit trois piscines complémentaires pour nager, jouer ou se détendre, avec un bassin chauffé apprécié dès le printemps.",
      "/rooms",
      "Choisir mon séjour",
    ],
    [
      "Toboggans géants",
      "De longues glissades pour les enfants comme pour les plus grands, entourées d'un solarium aménagé de transats et de parasols.",
      "/beach",
      "Voir les loisirs",
    ],
    [
      "Jacuzzi privatif · Gamme Prestige",
      "Envie de prolonger la baignade en toute intimité ? Nos mobil-homes Prestige disposent d'un jacuzzi privatif directement sur la terrasse en bois.",
      "/rooms/prestige",
      "Découvrir le Prestige",
    ],
  ];

  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s2-head">
          <div className="ed-folio-sm">
            Espace
            <br />
            Aquatique
          </div>
          <div className="ed-s2-title">
            <h1 className="ed-display">3 piscines & toboggans</h1>
          </div>
          <div className="ed-num">01</div>
        </div>

        <div className="ed-meta">
          <span>
            Bassins<strong>3 piscines dont 1 chauffée</strong>
          </span>
          <span>
            Attractions<strong>Toboggans géants</strong>
          </span>
          <span>
            Ouverture<strong>À partir du mois de mai</strong>
          </span>
          <span>
            Tarif<strong>Inclus pour les résidents</strong>
          </span>
        </div>

        <div className="ed-s2-stage">
          <div className="ed-s2-inset">
            <Photo id="aquatic-left" alt="Transats au soleil autour de la piscine" eager />
          </div>
          <div className="ed-s2-copy ed-copy">
            <p>
              Ouvert à partir du mois de mai, notre espace aquatique est pensé
              pour toute la famille : trois piscines lumineuses dont un bassin
              chauffé, des toboggans géants et un large solarium bordé de
              lavandes, palmiers et cyprès.
            </p>
            <p>
              L'accès aux bassins est entièrement compris dans votre séjour au
              Camping Les Manades.
            </p>
            <div className="ed-actions">
              <Save id="piscines" />
            </div>
          </div>
          <div className="ed-s2-hero">
            <Photo id="aquatic" alt="Les 3 piscines et toboggans du Camping Les Manades" eager />
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-s3-head">
          <div className="ed-folio-sm">Baignade & détente</div>
          <h2 className="ed-h2">À chacun son bassin</h2>
          <div className="ed-folio-sm">Accès inclus</div>
        </div>

        <div className="ed-s3-top">
          <div className="ed-s3-wide">
            <Photo id="lodge-jacuzzi" alt="Jacuzzi privatif du mobil-home Prestige" />
          </div>
          <div className="ed-s3-cols-wide ed-copy">
            {highlights.map(([title, copy, to, label]) => (
              <div className="ed-open-block" key={title}>
                <div className="ed-open-title">{title}</div>
                <p>{copy}</p>
                <div className="ed-actions">
                  <Action to={to}>{label}</Action>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function Beach() {
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s1-head">
          <div className="ed-folio">
            Loisirs &<br />
            Services
          </div>
          <h1 className="ed-display">Tout sur place</h1>
        </div>

        <div className="ed-meta">
          <span>
            Enfants<strong>Aire de jeux 2–12 ans</strong>
          </span>
          <span>
            Camping-cars<strong>Aire 24h/24 & 7j/7</strong>
          </span>
          <span>
            Pratique<strong>Sanitaires PMR & Wi-Fi</strong>
          </span>
          <span>
            Paiement<strong>ANCV acceptés · Animaux OK</strong>
          </span>
        </div>

        <div className="ed-s1-grid">
          <div className="ed-copy">
            <p>
              Le Camping Les Manades réunit tous les équipements essentiels pour
              des vacances sereines en Camargue : des jeux sécurisés pour les
              enfants, un terrain de pétanque entretenu, des sanitaires
              accessibles PMR et le Wi-Fi.
            </p>
            <p>
              Les camping-caristes disposent d'une aire de service autonome à
              l'entrée du domaine, ouverte 24h/24 et 7j/7 (CB ou espèces).
            </p>
          </div>
          <div className="ed-triptych">
            <Photo id="map-pitches" alt="Aire de jeux et emplacements" eager />
            <Photo id="map-campers" alt="Aire de service camping-car 24h/24" eager />
            <Photo id="terrace-left" alt="Terrain de pétanque convivial" eager />
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-s3-head">
          <div className="ed-folio-sm">Jeux & convivialité</div>
          <h2 className="ed-h2">Pour petits & grands</h2>
          <div className="ed-folio-sm">Services 3 étoiles</div>
        </div>

        <div className="ed-s3-top">
          <div className="ed-s3-wide">
            <Photo id="cover" alt="Camping Les Manades sous le soleil de Provence" />
          </div>
          <div className="ed-s3-col1 ed-copy">
            <p>
              <strong>Aire de jeux (2–12 ans) :</strong> espace sécurisé en
              accès libre avec structures multi-activités et toboggans pour se
              faire des copains de vacances.
            </p>
            <p>
              <strong>Animations & soirées :</strong> des rendez-vous ponctuels
              rythment la belle saison autour du bar et du terrain de pétanque.
            </p>
            <div className="ed-actions">
              <Action to="/rooms">Voir les hébergements</Action>
              <Save id="aire-jeux" />
            </div>
          </div>
          <div className="ed-s3-col2 ed-copy">
            <p>
              <strong>Aire camping-car 24h/24 :</strong> accessible à toute
              heure en autonomie directement à l'entrée du camping, avec
              paiement par carte bancaire ou espèces.
            </p>
            <p>
              <strong>Confort pratique :</strong> blocs sanitaires propres et
              accessibles PMR, connexion Wi-Fi, chèques-vacances ANCV acceptés
              et animaux autorisés (tenus en laisse).
            </p>
            <div className="ed-actions">
              <Action to="/rooms/aire-camping-car">Voir l'aire 24h/24</Action>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Collection({ kind }) {
  const isOffer = kind === "offers",
    items = isOffer ? offers : extras.slice(0, 3);
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s1-head">
          <div className="ed-folio">
            {isOffer ? "Offres saisonnières" : "Avec nos partenaires"}
          </div>
          <h1 className="ed-display">
            {isOffer ? "Bons plans" : "Sorties & Camargue"}
          </h1>
        </div>

        <div className="ed-meta">
          <span>
            Sélection<strong>{num(items.length)} propositions</strong>
          </span>
          <span>
            Saison<strong>{siteInfo.season}</strong>
          </span>
          <span>
            Inclus<strong>Piscines chauffées (dès mai)</strong>
          </span>
          <span>
            Conseils<strong>À la réception 8h–12h / 14h–19h</strong>
          </span>
        </div>

        <div className="ed-copy" style={{ maxWidth: "62ch" }}>
          <p>
            {isOffer
              ? "Profitez de nos formules douces d'avril à octobre, pour une semaine complète en famille ou le temps d'une Féria d'Arles."
              : "Partez à la découverte des incontournables de Camargue : cheval blanc dans les marais, manade traditionnelle ou piste cyclable jusqu'aux arènes d'Arles."}
          </p>
        </div>
      </section>

      {items.map((item, i) => (
        <section key={item.id} className="ed-band">
          <div className="ed-s2-head">
            <div className="ed-folio-sm">
              {isOffer ? "Bon plan" : "Sortie Camargue"}
            </div>
            <div className="ed-s2-title">
              <h2 className="ed-h2">{item.name || item.title}</h2>
            </div>
            <div className="ed-num">{num(i + 1)}</div>
          </div>

          <div className="ed-meta">
            <span>
              {isOffer ? "Durée" : "Format"}
              <strong>
                {isOffer ? "Minimum " + item.min + " nuits" : item.time}
              </strong>
            </span>
            <span>
              {isOffer ? "Avantage" : "Tarif indicatif"}
              <strong>
                {isOffer
                  ? item.discount
                    ? "−" + Math.round(item.discount * 100) + " % indicatif"
                    : "Soirée incluse"
                  : euro(item.price)}
              </strong>
            </span>
            <span>
              Réservation<strong>Directement ou via l'estimateur</strong>
            </span>
            <span>
              Index
              <strong>
                {num(i + 1)} / {num(items.length)}
              </strong>
            </span>
          </div>

          <div className="ed-s2-stage ed-s2-two">
            <div className="ed-s2-copy ed-copy">
              <p>{item.copy}</p>
              <div className="ed-actions">
                <Action
                  to={
                    "/reservations?" +
                    (isOffer ? "offer" : "add") +
                    "=" +
                    item.id
                  }
                >
                  {isOffer ? "Simuler cette offre" : "Ajouter au séjour"}
                </Action>
                {!isOffer && <Save id={item.id} />}
              </div>
            </div>
            <div className="ed-s2-hero">
              <Photo id={item.pic} eager={i === 0} alt={item.name || item.title} />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function Index({ journal = false }) {
  const items = journal ? articles : guides;
  const [hovered, setHovered] = useState(items[0].url);
  const preview = items.find((a) => a.url === hovered) || items[0];

  return (
    <div className="ed-page">
      <div className="ed-dir">
        <aside className="ed-dir-rail">
          <div>
            <div className="ed-folio">Les Manades</div>
            <div className="ed-folio">
              {journal ? "Carnet Camarguais" : "Autour d'Arles"}
            </div>
          </div>
          <div className="ed-copy">
            <p>
              {journal
                ? "Chroniques de saison, vie du camping et coups de cœur en Camargue."
                : "Quatre escapades incontournables au départ du camping : Arles antique, les marais de Camargue, les Saintes-Maries-de-la-Mer et les manades."}
            </p>
          </div>
          {preview && (
            <Link to={preview.url} className="ed-dir-preview">
              <Photo key={preview.url} id={preview.pic} alt={preview.title} eager />
              <figcaption>
                {preview.line} — {preview.title}
              </figcaption>
            </Link>
          )}
        </aside>

        <section
          className="ed-dir-list"
          aria-label={journal ? "Articles du carnet" : "Guides locaux"}
        >
          {items.map((a, i) => (
            <Link
              to={a.url}
              key={a.url}
              className="ed-dir-row"
              onMouseEnter={() => setHovered(a.url)}
              onFocus={() => setHovered(a.url)}
            >
              <div>
                <span className="ed-dir-name">{a.title}</span>
                <span className="ed-dir-sub">{a.line}</span>
              </div>
              <span className="ed-dir-index">{num(i + 1)}</span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}

export function Article({ a, items }) {
  const index = items.indexOf(a);
  if (items === articles) return <Letter a={a} index={index} />;
  const next = items[(index + 1) % items.length],
    path = "/destination";

  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s2-head">
          <div className="ed-folio-sm">
            <Link to={path}>{routes[path]}</Link>
          </div>
          <div className="ed-s2-title">
            <h1 className="ed-display">{a.title}</h1>
          </div>
          <div className="ed-num">{num(index + 1)}</div>
        </div>

        <div className="ed-meta">
          <span>
            Distance<strong>{a.line}</strong>
          </span>
          <span>
            Territoire<strong>Arles · Camargue</strong>
          </span>
          <span>
            Départ<strong>Camping Les Manades</strong>
          </span>
          <span>
            Guide
            <strong>
              {num(index + 1)} / {num(items.length)}
            </strong>
          </span>
        </div>

        <div className="ed-s2-stage ed-s2-two">
          <div className="ed-s2-copy ed-copy">
            {a.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="ed-actions">
              <Save id={a.slug} />
              <Action to={next.url}>Suivant · {next.title}</Action>
            </div>
          </div>
          <div className="ed-s2-hero">
            <Photo id={a.pic} alt={a.title} eager />
          </div>
        </div>
      </section>
    </div>
  );
}

const stops = [
  [
    "Accueil & Réception",
    28,
    20,
    "map-reception",
    "Ouvert tous les jours de 8h00 à 12h00 et de 14h00 à 19h00. Arrivée dès 16h (mobil-homes) ou 15h (emplacements). Infos sorties, Wi-Fi et ANCV.",
    "/contact",
  ],
  [
    "Espace Aquatique",
    52,
    36,
    "aquatic",
    "Trois piscines dont une chauffée et toboggans géants, ouverts dès le mois de mai. Accès inclus pour tous les vacanciers du camping.",
    "/wellness",
  ],
  [
    "Bar, Restaurant & Pétanque",
    72,
    24,
    "terrace",
    "Ouverts dès le mois de mai : apéritifs, dîners conviviaux, snacking et terrain de pétanque sablé juste à côté.",
    "/dining",
  ],
  [
    "Village Mobil-Homes",
    18,
    51,
    "lodge",
    "Gammes Confort, Premium, Prestige avec jacuzzi privatif et Famille 3 chambres — tous avec terrasse privative.",
    "/rooms",
  ],
  [
    "Aire de Jeux & Emplacements",
    68,
    56,
    "map-pitches",
    "Grands emplacements nus (100 à 150 m²) avec eau et électricité incluses, et aire de jeux sécurisée pour les 2–12 ans.",
    "/beach",
  ],
  [
    "Aire Camping-Car & Marais",
    54,
    80,
    "map-campers",
    "Aire de service autonome 24h/24 et 7j/7 (paiement CB ou espèces) à l'entrée du site, aux portes des marais de Camargue.",
    "/rooms/aire-camping-car",
  ],
];

export function MapPage() {
  return <Estate stops={stops} />;
}

const groups = {
  "Le camping": [
    ["cover", "Panorama du domaine"],
    ["map", "Plan illustré des Manades"],
    ["night", "Les Manades sous les étoiles"],
    ["map-reception", "Mas de l'accueil"],
  ],
  Hébergements: rooms.map((r) => [r.photos[0], r.name]),
  "Piscines & loisirs": [
    ["aquatic", "Les 3 piscines & toboggans"],
    ["aquatic-left", "Solarium et transats"],
    ["terrace-left", "Terrain de pétanque"],
    ["map-pitches", "Aire de jeux & emplacements"],
  ],
  "Soirées & Camargue": [
    ["terrace", "Bar & restaurant sous les lampions"],
    ["cover-right", "Chevaux blancs & flamants roses"],
    ["night-pool", "Piscine éclairée la nuit"],
    ["map-marshes", "Marais camarguais"],
  ],
};

export function Gallery() {
  const [filter, set] = useState("Tous"),
    [index, show] = useState(null);
  const list = groups[filter] || Object.values(groups).flat();
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s1-head">
          <div className="ed-folio">
            Album du
            <br />
            domaine
          </div>
          <h1 className="ed-display">Vues des Manades</h1>
        </div>

        <div className="ed-meta">
          <span>
            Planches<strong>{num(list.length)} sélectionnées</strong>
          </span>
          <span>
            Thème<strong>{filter}</strong>
          </span>
          <span>
            Style<strong>Aquarelle & encre</strong>
          </span>
          <span>
            Affichage<strong>Cliquer pour agrandir</strong>
          </span>
        </div>

        <div
          className="filters"
          style={{ justifyContent: "flex-start", marginBottom: 32 }}
        >
          {["Tous", ...Object.keys(groups)].map((g) => (
            <button key={g} aria-pressed={filter === g} onClick={() => set(g)}>
              {g}
            </button>
          ))}
        </div>

        <div className="ed-contact-sheet">
          {list.map(([pic, title], i) => (
            <button
              key={pic + i}
              className="ed-sheet-item"
              onClick={() => show(i)}
            >
              <Photo id={pic} alt={title} />
              <div className="ed-sheet-cap">
                <span>{title}</span>
                <span>{num(i + 1)}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {index !== null && (
        <Viewer
          photos={list.map((v) => v[0])}
          captions={list.map((v) => v[1])}
          index={index}
          close={() => show(null)}
        />
      )}
    </div>
  );
}

export function Contact() {
  const [draft, set] = useState("");
  return (
    <div className="ed-page">
      <section className="ed-band">
        <div className="ed-s2-head">
          <div className="ed-folio-sm">
            Contact
            <br />
            & Accès
          </div>
          <div className="ed-s2-title">
            <h1 className="ed-display">Nous contacter</h1>
          </div>
          <div className="ed-num">01</div>
        </div>

        <div className="ed-meta">
          <span>
            Adresse<strong>{siteInfo.address}</strong>
          </span>
          <span>
            Ville<strong>{siteInfo.city}</strong>
          </span>
          <span>
            Téléphone
            <strong>
              <a href={siteInfo.phoneHref}>{siteInfo.phone}</a>
            </strong>
          </span>
          <span>
            E-mail
            <strong>
              <a href={"mailto:" + siteInfo.email}>{siteInfo.email}</a>
            </strong>
          </span>
        </div>

        <div className="contact">
          <div className="ed-contact-info ed-copy">
            <div>
              <p>
                <strong>Horaires de la réception :</strong> tous les jours de{" "}
                {siteInfo.receptionHours}. Ouvert {siteInfo.season.toLowerCase()}.
              </p>
              <p>
                <strong>Arrivées & départs :</strong>
                <br />
                {siteInfo.checkinRental}
                <br />
                {siteInfo.checkinPitch}
                <br />
                {siteInfo.lateArrival}
              </p>
            </div>
            <div>
              <p>
                <strong>Camping-cars :</strong> aire de service autonome à
                l'entrée, ouverte 24h/24 et 7j/7 (CB ou espèces).
                <br />
                <strong>Paiements & accueil :</strong> Chèques-Vacances ANCV
                acceptés, animaux autorisés (tenus en laisse), sanitaires PMR.
              </p>
              <div className="ed-actions">
                <Action to="/map">Plan du camping</Action>
                <a className="label action" href={siteInfo.phoneHref}>
                  Appeler l'accueil
                </a>
              </div>
            </div>
            <Photo id="map-reception" alt="Accueil du Camping Les Manades à Arles" />
          </div>

          <form
            onChange={() => set("")}
            onSubmit={(e) => {
              e.preventDefault();
              set(
                Array.from(new FormData(e.currentTarget))
                  .map(([key, v]) => key + " — " + v)
                  .join("\n\n"),
              );
            }}
          >
            <h3>Préparer un message</h3>
            <p>
              Rédigez votre demande ci-dessous pour la télécharger ou l'envoyer
              directement par e-mail à{" "}
              <a href={"mailto:" + siteInfo.email} style={{ textDecoration: "underline" }}>
                {siteInfo.email}
              </a>
              .
            </p>
            <label>
              Nom
              <input name="Nom" required pattern=".*\S.*" />
            </label>
            <label>
              E-mail
              <input name="Email" type="email" required />
            </label>
            <label>
              Objet
              <input
                name="Objet"
                defaultValue={
                  new URLSearchParams(location.search).get("subject") ||
                  "Demande d'information — Camping Les Manades"
                }
                required
              />
            </label>
            <label>
              Message
              <textarea required name="Message" rows="4" />
            </label>
            {draft ? (
              <div className="ed-actions">
                <a
                  className="label solid"
                  href={
                    "mailto:" +
                    siteInfo.email +
                    "?subject=" +
                    encodeURIComponent("Demande — Camping Les Manades") +
                    "&body=" +
                    encodeURIComponent(draft)
                  }
                >
                  Ouvrir dans ma messagerie
                </a>
                <a
                  className="label action"
                  download="demande-camping-les-manades.txt"
                  href={
                    "data:text/plain;charset=utf-8," + encodeURIComponent(draft)
                  }
                >
                  Télécharger
                </a>
              </div>
            ) : (
              <Action solid type="submit">
                Préparer mon message
              </Action>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

function Letter({ a, index }) {
  const [b, c, d, e] = a.body,
    next = articles[(index + 1) % articles.length];
  return (
    <article className="ed-page">
      <section className="ed-band">
        <div className="ed-s2-head">
          <div className="ed-folio-sm">
            <Link to="/journal">Carnet Camarguais</Link>
            <br />
            {a.line}
          </div>
          <div className="ed-s2-title">
            <h1 className="ed-display">{a.title}</h1>
          </div>
          <div className="ed-num">{num(index + 1)}</div>
        </div>

        <div className="ed-meta">
          <span>
            Rubrique<strong>{a.line}</strong>
          </span>
          <span>
            Article
            <strong>
              {num(index + 1)} sur {num(articles.length)}
            </strong>
          </span>
          <span>
            Lieu<strong>Camping Les Manades</strong>
          </span>
          <span>
            Région<strong>Arles · Camargue</strong>
          </span>
        </div>

        <div className="ed-s2-stage ed-s2-two">
          <div className="ed-s2-copy ed-copy">
            <p>{b}</p>
            <p>{c}</p>
          </div>
          <div className="ed-s2-hero">
            <Photo id={a.pic} alt={a.title} eager />
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-s3-bottom">
          <div className="ed-s3-statement">
            <p className="ed-lead">{d}</p>
            <p style={{ marginTop: 18 }}>{e}</p>
            <p className="script" style={{ marginTop: 18 }}>
              Camping Les Manades
            </p>
          </div>
          <div className="ed-s3-square">
            <Link to={next.url} className="ed-dir-preview">
              <Photo id={next.pic} alt={next.title} />
              <figcaption>
                Suivant · {num(((index + 1) % articles.length) + 1)} {next.title}
              </figcaption>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
