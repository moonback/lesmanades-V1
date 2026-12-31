import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Photo, Action, Logo, Sun, Controls, src, mediaPos } from "./ui";
import { articles, siteInfo } from "./data";
import { getStage, scrollElementIntoStage } from "./scroll";
import { Dial, useDay } from "./Day";

function Cover() {
  const [i, change] = useState(0);
  const slides = ["cover", "aquatic", "lodge", "terrace"];
  const alts = [
    "Panorama illustré du Camping Les Manades à Arles, aux portes de la Camargue",
    "Espace aquatique avec trois piscines dont une chauffée et toboggans géants",
    "Mobil-home Prestige avec terrasse en bois et jacuzzi privatif sous les pins",
    "Soirée conviviale au bar-restaurant et terrain de pétanque sous les lampions",
  ];
  const ref = useRef();
  useEffect(() => {
    const stage = getStage();
    if (!stage) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const pan = () => {
      if (!media.matches && stage.scrollLeft <= innerWidth && ref.current)
        ref.current.style.transform =
          "translateX(" + stage.scrollLeft * 0.16 + "px)";
    };
    stage.addEventListener("scroll", pan, { passive: true });
    return () => stage.removeEventListener("scroll", pan);
  }, []);
  return (
    <section
      className="cover"
      aria-label="De l'aube aux étoiles au Camping Les Manades"
    >
      <h1>
        <Sun />
        <Logo />
        <span className="label">Arles · Camargue · {siteInfo.stars}</span>
      </h1>
      <div ref={ref} className="cinema">
        {slides.map((id, j) => (
          <img
            key={id}
            className={i === j ? "show" : ""}
            src={src(id)}
            style={{ objectPosition: mediaPos(id) }}
            alt={alts[j]}
            aria-hidden={i !== j}
            fetchPriority={j === 0 ? "high" : "low"}
          />
        ))}
      </div>
      <div className="edge">
        <div className="soundset" aria-hidden="true" />
        <a
          href="#day"
          aria-label="Faire défiler vers la droite pour commencer"
          className="discover label"
          onClick={(e) => {
            e.preventDefault();
            scrollElementIntoStage(document.getElementById("day"));
          }}
        >
          Découvrir la journée
        </a>
        <Controls i={i} count={4} change={change} />
      </div>
    </section>
  );
}

function Sprig() {
  return (
    <svg
      className="sprig"
      aria-hidden="true"
      viewBox="0 0 160 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M5 84Q50 60 76 45T147 7M33 68 46 43M78 44l7-21M60 54l22 3M100 30l20 3" />
      {[
        [43, 49, -63],
        [56, 55, -88],
        [80, 36, -65],
        [98, 29, -88],
        [109, 23, -23],
        [34, 69, 7],
        [66, 56, 11],
        [82, 57, -10],
        [113, 32, 17],
        [126, 15, -5],
      ].map(([x, y, a], i) => (
        <g
          key={i}
          transform={"translate(" + x + " " + y + ")rotate(" + a + ")"}
        >
          <path d="M0 0Q10-8 35-2Q14 6 0 0L29-2" />
        </g>
      ))}
      <ellipse cx="58" cy="40" rx="5" ry="9" transform="rotate(15 58 40)" />
      <ellipse cx="96" cy="43" rx="5" ry="9" transform="rotate(-35 96 43)" />
    </svg>
  );
}

function CamargueEmblem() {
  return (
    <svg
      className="engraving"
      aria-hidden="true"
      viewBox="0 0 160 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M80 12v96M52 28l28 24 28-24M80 34l-14-14M80 34l14-14" />
      <path d="M22 96q28-10 58 0t58 0" />
      <path d="M36 106q22-7 44 0t44 0" />
      <circle cx="80" cy="12" r="4" />
    </svg>
  );
}

export function Home() {
  const day = useDay();
  return (
    <>
      <Cover day={day} />
      <Dial day={day} />
      <section id="day" className="welcome wrap">
        <Sprig />
        <span className="label">Raphèle-lès-Arles · Parc de Camargue</span>
        <h2>Le soleil des Manades</h2>
        <p>
          À cinq minutes du centre historique d'Arles et aux portes de la
          Camargue sauvage, notre camping trois étoiles conjugue détente sous
          les pins, trois piscines dont une chauffée avec toboggans et grands
          emplacements nature. Ouvert du 1er avril au 31 octobre.
        </p>
        <Action to="/story">Découvrir le domaine</Action>
      </section>
      <section className="morning wrap">
        <div className="shutters">
          <Photo
            id="lodge"
            alt="Mobil-home Prestige avec terrasse en bois et jacuzzi privatif"
          />
        </div>
        <div>
          <span className="label">07:00 · Réveil sous les pins</span>
          <h2>
            Ouvrir la
            <br /> terrasse
          </h2>
          <p>
            Mobil-homes Confort, Premium, Prestige avec jacuzzi privatif ou
            Famille à trois chambres : chaque hébergement dispose de sa terrasse
            privative baignée de lumière matinale.
          </p>
          <Action to="/rooms">Voir les hébergements</Action>
        </div>
      </section>
      <section className="breakfast wrap">
        <div>
          <span className="label">09:00 · Emplacements & plein air</span>
          <h2>L'air de la Crau</h2>
          <p>
            De vastes emplacements nus de 100 à 150 m² avec eau et électricité
            incluses, ainsi qu'une aire de service camping-car autonome ouverte
            24h/24 et 7j/7.
          </p>
          <Action to="/rooms/emplacement-nu">Emplacements nus</Action>
          <Photo
            id="map-pitches"
            alt="Emplacements ombragés sous les oliviers pour tentes et camping-cars"
          />
        </div>
        <Photo
          id="lodge-jacuzzi"
          alt="Détail du jacuzzi privatif sur la terrasse bois"
        />
      </section>
      <section className="grove">
        <Photo
          id="cover-right"
          alt="Chevaux blancs de Camargue et flamants roses dans les marais voisins"
        />
        <div>
          <CamargueEmblem />
          <span className="label">11:30 · Aux portes du delta</span>
          <h2>Terre des manades</h2>
          <p>
            Flamants roses, taureaux noirs et chevaux blancs de Camargue vous
            attendent dès la sortie du camping. Balades à cheval, calèche ou
            visites de manades traditionnelles rythment les beaux jours.
          </p>
          <Action to="/experiences">Sorties & Camargue</Action>
        </div>
      </section>
      <section className="noon">
        <Photo
          id="aquatic"
          alt="Trois piscines dont une chauffée et toboggans géants au Camping Les Manades"
        />
        <div>
          <span className="label">14:00 · Ouvert dès mai</span>
          <h2>Plonger au soleil</h2>
          <Action to="/wellness">Espace aquatique</Action>
        </div>
      </section>
      <section className="rest wrap">
        <Photo
          id="aquatic-left"
          alt="Transats et parasols rayés au bord des piscines"
        />
        <div>
          <span className="label">16:30 · Loisirs en famille</span>
          <h2>Douce après-midi</h2>
          <p>
            Tandis que les enfants profitent de l'aire de jeux sécurisée (2–12
            ans) et des toboggans géants, savourez la tranquillité des allées
            arborées et du bassin chauffé.
          </p>
          <Action to="/beach">Loisirs & services</Action>
        </div>
        <Photo
          id="map-reception"
          alt="Mas provençal abritant l'accueil du Camping Les Manades"
        />
      </section>
      <section className="evening">
        <div className="wrap">
          <span className="label">18:30 · Terrain sablé & apéritif</span>
          <h2>L'heure de la pétanque</h2>
          <Photo
            id="terrace-left"
            alt="Partie de pétanque au crépuscule à côté du bar"
          />
          <p>
            À deux pas du bar, le terrain de pétanque entretenu rassemble
            habitués et voyageurs dans la bonne humeur provençale.
          </p>
          <Action to="/dining#bar">Autour du bar</Action>
        </div>
      </section>
      <section className="supper wrap">
        <Photo
          id="terrace"
          alt="Terrasse du bar-restaurant illuminée sous les lampions"
        />
        <div>
          <span className="label">20:30 · Bar & Restaurant</span>
          <h2>Sous les lampions</h2>
          <p>
            Dès le mois de mai, le bar et le restaurant deviennent le cœur
            animé du camping : apéritifs frais, snacking et dîners conviviaux
            ponctués de soirées d'été.
          </p>
          <Action to="/dining">Bar & restaurant</Action>
        </div>
        <Photo
          id="terrace-right"
          alt="Tables chaleureuses de la terrasse du soir"
        />
      </section>
      <section className="beyond wrap">
        <div>
          <span className="label">Demain · Autour d'Arles</span>
          <h2>Explorer la Camargue</h2>
          <p>
            Les Arènes antiques d'Arles à 5 minutes, l'abbaye de Montmajour, les
            plages sauvages des Saintes-Maries-de-la-Mer et les sentiers du Parc
            naturel régional de Camargue.
          </p>
          <Action to="/destination">Autour d'Arles</Action>
          <br />
          <Action to="/experiences">Idées de sorties</Action>
          <br />
          <Action to="/itinerary">Préparer votre séjour</Action>
        </div>
        <Photo
          id="cover-left"
          alt="Mobil-homes ombragés en lisière des pistes vers Arles"
        />
      </section>
      <section className="atlas">
        <Link to="/map">
          <Photo id="map" alt="Plan illustré du Camping Les Manades" />
          <span className="label solid">Parcourir le plan</span>
        </Link>
      </section>
      <section className="journalTease wrap">
        <span className="label">Histoires & conseils</span>
        <h2>Carnet Camarguais</h2>
        <div className="trio">
          {articles.slice(0, 3).map((a) => (
            <Link key={a.slug} to={a.url}>
              <Photo id={a.pic} alt={a.title} />
              <h3>{a.title}</h3>
            </Link>
          ))}
        </div>
        <Action to="/journal">Lire le carnet</Action>
      </section>
      <section className="closing">
        <Photo
          id="night"
          alt="Camping Les Manades sous les étoiles de Camargue"
        />
        <div className="goodnight">
          <span className="label">23:00 · Ciel étoilé</span>
          <div className="script">Douce nuit en Camargue.</div>
        </div>
        <div className="lastcall">
          <Sun />
          <h2>Réserver un séjour</h2>
          <Action to="/reservations" solid>
            Estimer mon séjour
          </Action>
          <Action to="/offers">Voir les bons plans</Action>
        </div>
      </section>
    </>
  );
}
