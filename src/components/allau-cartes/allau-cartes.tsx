import React, { useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-cartes.module.css";
export interface AllauCartesProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { AllauWatermarkLightbox } from "../../shared/allau-watermark-lightbox";
import type { WatermarkLightboxItem } from "../../shared/allau-watermark-lightbox";

const THUMB = (id: string) =>
  mediaUrl(id);
const FULL = (id: string) =>
  mediaUrl(id);

const CARTES_VOEUX = [
  "03296b53b4e04f4d9fe70a29d9a3ae02~mv2.jpg",
  "eca7ced5545b4b9184cf37036a6ef013~mv2.jpg",
  "3c1f8c85c47542c7b07e8aefbd6e1ed8~mv2.jpg",
];
const CARTES_FETES = [
  "03a683f399e84403abedad6bc8eb27d7~mv2.jpg",
  "664f3a322a62495e8d43bbb135b1ea57~mv2.jpg",
  "b554cf84d53a4396a6ee41d9326b7e54~mv2.jpg",
  "a3a28a76702243e28763938db9afc0bf~mv2.jpg",
  "b426da202aba4ee0b8db6bd5b75c6af4~mv2.jpg",
  "94bd931efdfb4b789b600eeb6d19dc59~mv2.jpg",
  "869ca74aa3ee415e942c8588cefba31c~mv2.jpg",
  "5cadaf17a5d64cc9b036ec97f02a3310~mv2.jpg",
  "57ea5cbb3bd54843a21c05b711397be1~mv2.jpg",
  "b2bda85e5b8f43549ec56dd48611171a~mv2.jpg",
  "fbb300bb012746fabac7ad94dc61f5e7~mv2.jpg",
  "346e7fced97447de8869e6289d3db3e0~mv2.jpg",
  "befb8cc7a76a43d1ba476d7d843aebb5~mv2.jpg",
  "9c2048c33f284d4f81b3ce46455fa0cf~mv2.jpg",
  "39b554381305440694fef17cade7d485~mv2.jpg",
  "3da2bd68610448fa8a382b6825fc2eb9~mv2.jpg",
];

const ALL_LIGHTBOX_ITEMS: WatermarkLightboxItem[] = [
  ...CARTES_VOEUX.map((id, i) => ({
    url: FULL(id),
    num: "N° " + (i + 1),
    cat: "Carte de vœux",
  })),
  ...CARTES_FETES.map((id, i) => ({
    url: FULL(id),
    num: "N° " + (i + 4),
    cat: "Carte Fêtes / Naissance",
  })),
];

const AllauCartes: FC<AllauCartesProps> = ({ id, className, direction }) => {
  const [lbIdx, setLbIdx] = useState<number | null>(null);

  return (
    <div id={id} dir={direction} className={clsx("allau-cartes", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Créations prêtes à envoyer</div>
        <h1>Cartes Artisanales Faites Main</h1>
        <p>
          Toutes les cartes de cette page sont déjà réalisées et n&rsquo;attendent qu&rsquo;à trouver leur destination. <strong>Relevez simplement le numéro de la carte</strong> qui vous plaît (ou cliquez dessus pour l&rsquo;agrandir et commander directement) !
        </p>
        <div className={styles.infoStrip}>
          <span className={styles.infoChip}>✉️ Carte classique : 5 €</span>
          <span className={styles.infoChip}>👶 Félicitations naissance : 7 €</span>
          <span className={styles.infoChip}>📦 Hors frais de port · Délai 1 sem.</span>
        </div>
      </section>

      <section className={styles.block}>
        <div className={styles.container}>
          <div className={styles.secHead}>
            <div className={styles.script}>Collection</div>
            <h2>Cartes de vœux (N° 1 à N° 3)</h2>
            <div className={styles.goldRule} />
          </div>
          <div className={styles.grid3}>
            {CARTES_VOEUX.map((c, idx) => {
              const num = idx + 1;
              return (
                <article
                  className={styles.card}
                  key={c}
                  onClick={() => setLbIdx(idx)}
                  onContextMenu={(e) => e.preventDefault()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLbIdx(idx);
                    }
                  }}
                >
                  <div className={styles.media}>
                    <img
                      src={THUMB(c)}
                      alt={"Carte artisanale N° " + num + " — Carte de vœux"}
                      loading="lazy"
                      draggable={false}
                    />
                    <span className={styles.cardNum}>N° {num}</span>
                  </div>
                  <div className={styles.carteFoot}>
                    <span>Carte <strong>N° {num}</strong></span>
                    <span className={styles.carteZoom}>Agrandir ↗</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.secHead} style={{ marginTop: "48px" }}>
            <div className={styles.script}>Toutes occasions</div>
            <h2>Cartes Fêtes, Naissances &amp; Anniversaires (N° 4 à N° 19)</h2>
            <div className={styles.goldRule} />
          </div>
          <div className={styles.grid4}>
            {CARTES_FETES.map((c, idx) => {
              const num = idx + 4;
              const globalIdx = CARTES_VOEUX.length + idx;
              return (
                <article
                  className={styles.card}
                  key={c}
                  onClick={() => setLbIdx(globalIdx)}
                  onContextMenu={(e) => e.preventDefault()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLbIdx(globalIdx);
                    }
                  }}
                >
                  <div className={styles.media}>
                    <img
                      src={THUMB(c)}
                      alt={"Carte artisanale N° " + num + " — Carte Fêtes / Naissance"}
                      loading="lazy"
                      draggable={false}
                    />
                    <span className={styles.cardNum}>N° {num}</span>
                  </div>
                  <div className={styles.carteFoot}>
                    <span>Carte <strong>N° {num}</strong></span>
                    <span className={styles.carteZoom}>Agrandir ↗</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={styles.actions}>
            <a
              className={clsx(styles.btn, styles.btnPrimary)}
              href="mailto:allaucreative@gmail.com?subject=Commande%20de%20carte%20artisanale%20AllauCreative&body=Bonjour%20Laureline%2C%0A%0AJe%20souhaite%20commander%20la%20carte%20N%C2%B0%20..."
            >
              Commander par e-mail →
            </a>
            <a
              className={clsx(styles.btn, styles.btnOutline)}
              href="https://wa.me/33613340094?text=Bonjour%20Laureline%2C%20je%20souhaite%20commander%20la%20carte%20artisanale%20N%C2%B0%20"
              target="_blank"
              rel="noopener noreferrer"
            >
              Demander sur WhatsApp
            </a>
          </div>
        </div>
      </section>

      <AllauWatermarkLightbox
        items={ALL_LIGHTBOX_ITEMS}
        index={lbIdx}
        mode="carte"
        onClose={() => setLbIdx(null)}
        onChangeIndex={setLbIdx}
      />
    </div>
  );
};

export default AllauCartes;
