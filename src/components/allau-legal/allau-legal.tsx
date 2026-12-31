import React from "react";
import type { FC } from "react";
import styles from "./allau-legal.module.css";
import { LEGAL_PAGES } from "./legal-data";
import { routeUrl } from "../../shared/paths";

export interface AllauLegalProps {
  slug: "cgv" | "mentions-legales" | "politique-de-confidentialite";
}

const AllauLegal: FC<AllauLegalProps> = ({ slug }) => {
  const page = LEGAL_PAGES[slug];
  return (
    <div className={styles.root}>
      <section className={styles.hero}>
        <div className={styles.heroIn}>
          {page.eyebrow && <p className={styles.eyebrow}>{page.eyebrow}</p>}
          {page.kicker && <p className={styles.kicker}>{page.kicker}</p>}
          <h1 className={styles.title}>{page.title}</h1>
          {page.subtitle && <p className={styles.subtitle}>{page.subtitle}</p>}
        </div>
      </section>

      <section className={styles.bodySec}>
        <div className={styles.card}>
          {page.bodyBlocks.map((html, idx) => (
            <div
              key={idx}
              className={styles.rich}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ))}
        </div>
        <div className={styles.backWrap}>
          <a className={styles.backBtn} href={routeUrl("/")}>
            ← Retour à l’accueil
          </a>
        </div>
      </section>
    </div>
  );
};

export default AllauLegal;
