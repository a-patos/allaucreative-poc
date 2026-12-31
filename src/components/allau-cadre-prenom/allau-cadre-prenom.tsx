import React, { useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-cadre-prenom.module.css";
export interface AllauCadrePrenomProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { AllauBookingModal } from "../../shared/allau-booking-modal";
import type { BookingModalService } from "../../shared/allau-booking-modal";

const IMG =
  mediaUrl("1ee9cf_d89fcde7a559466682b69057fb479e62~mv2.jpg");

const AllauCadrePrenom: FC<AllauCadrePrenomProps> = ({ id, className, direction }) => {
  const [booking, setBooking] = useState<BookingModalService | null>(null);

  return (
    <div id={id} dir={direction} className={clsx("allau-cadre-prenom", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Cadeau de naissance · Fait main</div>
        <h1>Cadre Lettre Prénom Personnalisé</h1>
        <p>
          Envie d&rsquo;une décoration unique pour la chambre de bébé ou d&rsquo;un cadeau de naissance qui marquera les esprits ? Ce cadre personnalisé rassemble tous les souvenirs de sa venue au monde.
        </p>
      </section>

      <section className={styles.block}>
        <div className={styles.split}>
          <div className={styles.frame}>
            <img src={IMG} alt="Cadre Lettre Prénom personnalisé AllauCreative" />
          </div>
          <div className={styles.text}>
            <div className={styles.eyebrow}>Comment ça fonctionne ?</div>
            <h2>C&rsquo;est assez simple en fait !</h2>
            <p>Vous me communiquez les informations suivantes pour créer un cadre 100 % à son image :</p>
            <ul className={styles.list}>
              <li>Le <strong>prénom</strong> de l&rsquo;enfant et la <strong>couleur</strong> souhaitée</li>
              <li>Sa <strong>date</strong>, son <strong>heure</strong>, son <strong>poids</strong>, sa <strong>taille de naissance</strong> et son petit <strong>surnom</strong></li>
              <li>Une <strong>photo de son joli visage</strong> (prise de près pour un rendu tout mignon)</li>
              <li>Le <strong>thème</strong> désiré (lutins, lapins, forêt, licornes, dinosaures, déco de sa chambre…)</li>
            </ul>
            <div className={styles.meta}>
              Attention : je ne modifie ni le style de la lettre ni la disposition du texte, et merci de ne pas changer d&rsquo;idée en cours de réalisation. Retrait à l&rsquo;atelier de Porcheville (78).
            </div>
            <div className={styles.prices}>
              <div className={styles.priceBox}>
                <div className={styles.priceLabel}>Cadre 1 enfant</div>
                <div className={styles.priceNum}>60 €</div>
                <button
                  type="button"
                  className={clsx(styles.btn, styles.btnPrimary)}
                  style={{ width: "100%", marginTop: "10px", padding: "9px 12px", fontSize: "12px" }}
                  onClick={() =>
                    setBooking({
                      title: "Cadre Lettre Prénom",
                      dur: "15 min",
                      price: "60 €",
                      img: IMG,
                    })
                  }
                >
                  Réserver (60 €) →
                </button>
              </div>
              <div className={clsx(styles.priceBox, styles.priceBoxGold)}>
                <div className={styles.priceLabel}>Jumeaux / Jumelles (30×30)</div>
                <div className={styles.priceNum}>80 €</div>
                <button
                  type="button"
                  className={clsx(styles.btn, styles.btnPrimary)}
                  style={{ width: "100%", marginTop: "10px", padding: "9px 12px", fontSize: "12px" }}
                  onClick={() =>
                    setBooking({
                      title: "Cadre prénom jumeaux/jumelles 30x30",
                      dur: "15 min",
                      price: "80 €",
                      img: IMG,
                    })
                  }
                >
                  Réserver (80 €) →
                </button>
              </div>
            </div>
            <p className={styles.smallNote}>
              Pour les jumeaux et jumelles, je m&rsquo;adapte à un tarif qui reste tout à fait abordable (voir exemples dans la <a href={routeUrl("/galerie")}>galerie</a>).
            </p>
            <div className={styles.actions}>
              <a className={clsx(styles.btn, styles.btnOutline)} href={routeUrl("/gift-card")}>Offrir en carte cadeau</a>
              <a
                className={clsx(styles.btn, styles.btnOutline)}
                href="https://wa.me/33613340094?text=Bonjour%20Laureline%2C%20je%20souhaite%20un%20renseignement%20sur%20le%20Cadre%20Lettre%20Pr%C3%A9nom"
                target="_blank"
                rel="noopener noreferrer"
              >
                Poser une question sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <AllauBookingModal service={booking} onClose={() => setBooking(null)} />
    </div>
  );
};

export default AllauCadrePrenom;
