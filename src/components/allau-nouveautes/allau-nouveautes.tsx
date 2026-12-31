import React, { useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-nouveautes.module.css";
export interface AllauNouveautesProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { AllauBookingModal } from "../../shared/allau-booking-modal";
import type { BookingModalService } from "../../shared/allau-booking-modal";

const IMG = (id: string) =>
  mediaUrl(id);

const NOUV = [
  { t: "Cloche en verre lumineuse surmontée d’un cœur", p: "90 €", s: "Quantité : 1", i: "e180b9715b4d4acabf886093810bb490~mv2.jpg", d: "Cette cloche lumineuse mettra délicatement en valeur la main de bébé." },
  { t: "La boule suspendue", p: "75 €", s: "Quantité : 3", i: "db7067d66a5c48919ea1eaa56d860518~mv2.jpg", d: "La main ou le pied de bébé n’ont jamais fait autant d’effet dans cette boule en verre avec sa suspension en fer (1 support simple noir, 1 simple blanc, 1 lune noir)." },
  { t: "Cloche en verre cœur — Forme ronde", p: "70 €", s: "Quantité : 2", i: "bb92a564ea1b4f559475f1bd9e5de02a~mv2.jpg", d: "Avec cette boule en verre surmontée d’un cœur, la main de bébé devient une œuvre toute en douceur." },
  { t: "Cloche en verre surmontée d’un cœur", p: "70 €", s: "Quantité : 2", i: "29be1b94115c4aa0907cebff6e819a37~mv2.jpg", d: "Variante élégante de la précédente (1 socle blanc / 1 socle bois)." },
  { t: "Boule en verre avec sa corde", p: "120 €", s: "Quantité : 1", i: "1f19118b5e3f4ee0b8cbc38e848b4665~mv2.jpg", d: "Cette magnifique boule en verre à poser fera le plus bel effet avec les mains de vos enfants ou main + pied (Ø 19 cm · H 22 cm)." },
  { t: "Boule en verre sur support en fer", p: "70 €", s: "Quantité : 1", i: "905b00831e5343beb15ee3e22db4c1c4~mv2.jpg", d: "Un style moderne pour mettre en valeur la main d’un bébé ou petit enfant sur du sable de couleur au choix." },
  { t: "Goutte d’eau en verre", p: "120 € (2) · 170 € (3)", s: "Quantité : 1", i: "fbd09d2b4c3d424a8c093d876dc91c77~mv2.jpg", d: "Pour décorer de manière originale : 1 pied + 1 main ou 2 à 3 mains d’enfants (fratrie) avec sable de couleur au choix." },
  { t: "Cloche en verre lumineuse — Forme allongée", p: "70 €", s: "Quantité : 2", i: "8cc4c92e012d4918a292429efd676c01~mv2.jpg", d: "Cloche en verre à poser parfaite pour la main de votre enfant (fournie avec 3 piles AAA)." },
  { t: "Boule en verre avec son socle bois", p: "70 €", s: "Quantité : 2", i: "97453f5dd691455291f4bde044943a49~mv2.jpg", d: "Sobre et élégante, parfaite pour offrir ou se l’offrir (1 socle noir / 1 socle bois foncé)." },
  { t: "Boule en verre irisée avec sa corde blanche", p: "120 €", s: "Quantité : 2", i: "276f05a871ea4a8baca53467da60e29b~mv2.jpg", d: "Ses reflets irisés lui donnent de magnifiques nuances et sa corde blanche une touche toute douce (Ø 19 cm · H 22 cm)." },
];

const AllauNouveautes: FC<AllauNouveautesProps> = ({ id, className, direction }) => {
  const [booking, setBooking] = useState<BookingModalService | null>(null);

  return (
    <div id={id} dir={direction} className={clsx("allau-nouveautes", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Quantités limitées · En stock à l&rsquo;atelier</div>
        <h1>Nouveautés &amp; Cloches en verre</h1>
        <p>
          Je vous présente ici les nouveautés et cloches disponibles en stock — les quantités sont limitées, alors faites vite ! Cliquez sur le support qui vous plaît pour <strong>copier automatiquement sa référence</strong> et choisir votre créneau sur Google Agenda.
        </p>
        <div className={styles.infoStrip}>
          <span className={styles.infoChip}>✨ 10 supports uniques disponibles</span>
          <span className={styles.infoChip}>📅 Réservation directe sur Google Agenda</span>
        </div>
      </section>

      <section className={styles.block}>
        <div className={styles.container}>
          <div className={styles.grid3}>
            {NOUV.map((x) => {
              const src = IMG(x.i);
              return (
                <article className={styles.card} key={x.t}>
                  <div className={styles.media}>
                    <img src={src} alt={x.t} loading="lazy" />
                    <span className={styles.badgeStock}>{x.s}</span>
                    <span className={styles.badgePrice}>{x.p}</span>
                  </div>
                  <div className={styles.body}>
                    <h3>{x.t}</h3>
                    <p>{x.d}</p>
                    <button
                      type="button"
                      className={styles.btn}
                      onClick={() =>
                        setBooking({
                          title: "Moulage unique — " + x.t,
                          dur: "30 min",
                          price: x.p,
                          img: src,
                        })
                      }
                    >
                      Réserver ce support →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AllauBookingModal service={booking} onClose={() => setBooking(null)} />
    </div>
  );
};

export default AllauNouveautes;
