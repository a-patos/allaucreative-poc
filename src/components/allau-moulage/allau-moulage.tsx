import React, { useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-moulage.module.css";
export interface AllauMoulageProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { AllauBookingModal } from "../../shared/allau-booking-modal";
import type { BookingModalService } from "../../shared/allau-booking-modal";

const IMG = (id: string, w = 640, h = 640) =>
  mediaUrl(id);

type Cat = "all" | "bebe" | "famille" | "grossesse";

type MoulageItem = {
  cat: Exclude<Cat, "all">;
  img: string;
  title: string;
  price: string;
  dur: string;
  desc: string;
  href?: string;
  cta?: string;
};

const ITEMS: MoulageItem[] = [
  { cat: "bebe", img: "49a196ffe53a4c809728dc388ef9dad1~mv2.jpg", title: "Cadre Souvenirs 25 × 25 cm", price: "120 €", dur: "30 min", desc: "Prénom et date de naissance, 2 empreintes, avec ou sans photo. Cadre noir ou blanc." },
  { cat: "bebe", img: "47d8327e6b5e46c4a1cc0cbd894bfca3~mv2.jpg", title: "Cadre Souvenirs Fleurs 25 × 25 cm", price: "150 €", dur: "30 min", desc: "Prénom et 2 empreintes sublimés par des fleurs séchées de la couleur choisie. Cadre noir ou blanc." },
  { cat: "bebe", img: "ef310ff7c1af4637aa1634ff647818aa~mv2.jpg", title: "Cadre Souvenirs 1 empreinte", price: "70 €", dur: "30 min", desc: "Format 25 × 25 cm, 1 empreinte nacrée ou patinée avec fond de cadre couleur unie au choix." },
  { cat: "bebe", img: "2af4c45985ba41b8aaca729ad2c9f98a~mv2.jpg", title: "Cadre Souvenirs 30 × 40 ou 35 × 35 cm", price: "Dès 150 €", dur: "30 min", desc: "2 empreintes : 150 € · 3 empreintes : 190 € · 4 empreintes : 220 €. Avec ou sans photo, personnalisation au choix." },
  { cat: "bebe", img: "8cfc736745034fed9c9b960555358833~mv2.jpg", title: "Cadre LOVE", price: "200 €", dur: "30 min", desc: "Personnalisable avec bonnet, bracelet et pince cordon de la naissance de bébé." },
  { cat: "bebe", img: "70ea0bec413b4872ad96bf18581ac45a~mv2.jpg", title: "Moulage enfant (1 empreinte)", price: "70 €", dur: "30 min", desc: "1 empreinte présentée sous boule en verre, sur planche bois ou support plâtre sur trépied." },
  { cat: "bebe", img: "52dbd06bcde34b6c96385926fd876985~mv2.jpg", title: "Spécial Fêtes", price: "70 €", dur: "30 min", desc: "1 empreinte de main bébé ou enfant sur socle en plâtre rond ou cœur (blanc ou couleur au choix, avec ou sans ruban)." },
  { cat: "bebe", img: "2af5c15c2b184604a7d4c59bef0c387a~mv2.jpg", title: "Plateau Fratrie", price: "120 €", dur: "30 min", desc: "Vos enfants sont grands mais vous souhaitez garder un souvenir unique : plateau en bois avec 2 empreintes." },
  { cat: "bebe", img: "661811236dcd4169839e4123f05286ad~mv2.jpg", title: "Love Palette", price: "220 €", dur: "30 min", desc: "Composition poétique 1 main et 2 pieds sur palette artistique." },
  { cat: "bebe", img: "36437cf9a3ad4863b7903fcac3bc81f9~mv2.jpg", title: "Cadre Lettre Prénom", price: "60 € · Jumeaux 80 €", dur: "15 min", desc: "Prénom, date, heure, poids, taille de naissance, surnom et thème au choix lors du rendez-vous. Cadre noir ou blanc.", href: routeUrl("/about-3"), cta: "Voir les détails →" },
  { cat: "famille", img: "5dbfe1c35a7a4ac9a49e8d510af0fdc7~mv2.jpg", title: "Moulage Couple", price: "200 €", dur: "30 min", desc: "Mains enlacées, support plâtre ou bois inclus. Option cloche en verre : +60 €." },
  { cat: "famille", img: "cf06e1136d87494380787b7af6e8f5ec~mv2.jpg", title: "Moulage Famille", price: "Dès 220 €", dur: "60 min", desc: "3 empreintes : 220 € · 4 empreintes : 270 € · Empreinte supp. : +70 € par empreinte. Support bois ou plâtre inclus (option cloche selon nb)." },
  { cat: "famille", img: "83b79858b7654d2d96e0785716a6d5d5~mv2.jpg", title: "Famille Palette", price: "Dès 280 €", dur: "60 min", desc: "3 empreintes : 280 € · 4 empreintes : 320 € · 5 empreintes : 370 € (+70 € par empreinte supplémentaire)." },
  { cat: "grossesse", img: "b818405ad6614e0b899ee086ee4252e5~mv2.jpg", title: "Moulage Grossesse (buste ou ventre)", price: "Dès 300 €", dur: "60 min", desc: "À partir du 7e mois de grossesse. Sur devis selon les finitions (feuille d'or, drapé, nacré)." },
  { cat: "grossesse", img: "7d4f905dbd674d94a3ec59baf9c684c8~mv2.jpg", title: "Empreinte visage", price: "Sur devis", dur: "45 min", desc: "Sculpture de visage fine et lumineuse, réalisée sur devis personnalisé." },
];

const FILTERS: { id: Cat; label: string }[] = [
  { id: "all", label: "Toutes mes créations (15)" },
  { id: "bebe", label: "Bébés & Enfants" },
  { id: "famille", label: "Couples & Familles" },
  { id: "grossesse", label: "Grossesse & Sur-mesure" },
];

const AllauMoulage: FC<AllauMoulageProps> = ({ id, className, direction }) => {
  const [filter, setFilter] = useState<Cat>("all");
  const [booking, setBooking] = useState<BookingModalService | null>(null);
  const shown = filter === "all" ? ITEMS : ITEMS.filter((x) => x.cat === filter);

  return (
    <div id={id} dir={direction} className={clsx("allau-moulage", styles.root, className)}>
      <section className={styles.catHero}>
        <div className={styles.eyebrow}>Atelier Porcheville · Yvelines (78)</div>
        <h1>Moulages 3D &amp; Tarifs</h1>
        <p>Toutes mes empreintes corporelles sont façonnées à la main avec de l&rsquo;alginate naturel hypoallergénique. Couleurs et finitions incluses sans supplément.</p>
        <div className={styles.infoStrip}>
          <span className={styles.infoChip}>💳 Paiement CB ou espèces lors de la séance</span>
          <span className={styles.infoChip}>⏳ Délai artisanal : 2 à 4 semaines</span>
          <span className={styles.infoChip}>📍 Retrait direct à l&rsquo;atelier (Porcheville)</span>
        </div>
      </section>

      <section className={styles.block}>
        <div className={styles.container}>
          <div className={styles.filterBar} role="tablist" aria-label="Filtrer les créations">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={clsx(styles.filterBtn, filter === f.id && styles.filterActive)}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className={styles.grid3}>
            {shown.map((x) => {
              const src = IMG(x.img);
              return (
                <article className={styles.itemCard} key={x.title}>
                  <div className={styles.itemMedia}>
                    <img src={src} alt={x.title} loading="lazy" />
                    <span className={styles.badgePrice}>{x.price}</span>
                  </div>
                  <div className={styles.itemBody}>
                    <h3>{x.title}</h3>
                    <p>{x.desc}</p>
                    {x.href ? (
                      <a className={clsx(styles.btn, styles.btnPrimary, styles.btnFull)} href={x.href}>
                        {x.cta || "Voir les détails →"}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={clsx(styles.btn, styles.btnPrimary, styles.btnFull)}
                        onClick={() =>
                          setBooking({
                            title: x.title,
                            dur: x.dur,
                            price: x.price,
                            img: src,
                          })
                        }
                      >
                        Réserver cette séance →
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={clsx(styles.block, styles.alt)}>
        <div className={clsx(styles.container, styles.paletteSplit)}>
          <div className={styles.paletteFrame}>
            <img src={IMG("0e136f944b0148029162aafcda6825d9~mv2.jpg", 760, 760)} alt="Palette de couleurs moulage 3D AllauCreative" />
          </div>
          <div className={styles.paletteText}>
            <div className={styles.eyebrow}>Finitions offertes</div>
            <h2>Différentes couleurs pour vos empreintes</h2>
            <p>
              Lors de la prise d&rsquo;empreinte à l&rsquo;atelier, vous choisissez librement la teinte et la patine de votre création (nacrée, dorée, champagne, argentée, bronze, blanc pur…) <strong>sans aucun supplément</strong>.
            </p>
            <div className={styles.actions}>
              <a className={clsx(styles.btn, styles.btnPrimary)} href={routeUrl("/book-online")}>Réserver une séance →</a>
              <a className={clsx(styles.btn, styles.btnOutline)} href={routeUrl("/gift-card")}>Offrir en carte cadeau</a>
            </div>
          </div>
        </div>
      </section>

      <AllauBookingModal service={booking} onClose={() => setBooking(null)} />
    </div>
  );
};

export default AllauMoulage;
