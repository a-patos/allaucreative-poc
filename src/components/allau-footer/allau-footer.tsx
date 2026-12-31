import React from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-footer.module.css";
export interface AllauFooterProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }

const AllauFooter: FC<AllauFooterProps> = ({ id, className, direction }) => {
  return (
    <footer id={id} dir={direction} className={clsx("allau-footer", styles.root, className)}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <span className={styles.brandName}>AllauCreative</span>
            <p className={styles.brandSub}>Atelier de moulage 3D · Yvelines (78)</p>
            <p>
              Empreintes corporelles 3D faites main dès la naissance : bébés, fratries, couples, familles, grossesse, cadres souvenirs et cartes artisanales.
            </p>
            <p className={styles.addr}>📍 38 rue des Pressoirs, 78440 Porcheville</p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className={styles.navList}>
              <li><a href={routeUrl("/")}>Accueil</a></li>
              <li><a href={routeUrl("/moulage-3d")}>Moulages &amp; Tarifs</a></li>
              <li><a href={routeUrl("/about-3-1")}>Nouveautés &amp; Cloches</a></li>
              <li><a href={routeUrl("/about-3")}>Cadre Lettre Prénom</a></li>
              <li><a href={routeUrl("/cartes-disponibles")}>Cartes artisanales</a></li>
              <li><a href={routeUrl("/galerie")}>Galerie photos</a></li>
              <li><a href={routeUrl("/gift-card")}>Carte cadeau</a></li>
              <li><a href={routeUrl("/book-online")}>Réserver une séance</a></li>
              <li><a href={routeUrl("/a-propos")}>À propos</a></li>
              <li><a href={routeUrl("/blog")}>Blog</a></li>
            </ul>
          </div>

          <div className={styles.contact}>
            <h4>Contact direct</h4>
            <p>📧 <a href="mailto:allaucreative@gmail.com">allaucreative@gmail.com</a></p>
            <p>📞 <a href="tel:+33613340094">06 13 34 00 94</a></p>
            <div className={styles.social}>
              <a href="https://www.instagram.com/allaucreative/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.facebook.com/people/AllauCreative/100063641944663/" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://wa.me/33613340094" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 AllauCreative — Laureline SEGRESTAN EI · SIRET 979 116 332 00011</span>
          <div className={styles.legal}>
            <a href={routeUrl("/mentions-legales")}>Mentions légales</a>
            <a href={routeUrl("/cgv")}>CGV</a>
            <a href={routeUrl("/politique-de-confidentialite")}>Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AllauFooter;
