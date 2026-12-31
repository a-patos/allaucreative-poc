import React from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-apropos.module.css";
export interface AllauAproposProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }

const IMG = (id: string, w = 840, h = 840) =>
  mediaUrl(id);

const FB_URL = "https://www.facebook.com/people/AllauCreative/100063641944663/";

const AllauApropos: FC<AllauAproposProps> = ({ id, className, direction }) => (
  <div id={id} dir={direction} className={clsx("allau-apropos", styles.root, className)}>
    <section className={styles.hero}>
      <div className={clsx(styles.eyebrow, styles.eyebrowCenter)}>Derrière l&rsquo;atelier · Porcheville (78)</div>
      <h1>AllauCreative en quelques mots</h1>
      <p>
        La douceur d&rsquo;une ancienne infirmière, la précision d&rsquo;une artisane certifiée, pour graver dans le temps vos plus beaux souvenirs de vie.
      </p>
    </section>

    <section className={styles.block}>
      <div className={clsx(styles.container, styles.split)}>
        <div className={styles.aboutFrame}>
          <img
            src={IMG("6d98c6ad4cd544a3b2bccb7b35264cda~mv2.jpg")}
            alt="Laureline Segrestan réalisant une empreinte 3D en atelier"
            className={styles.portraitImg}
          />
        </div>
        <div className={styles.aboutText}>
          <div className={styles.eyebrow}>Mon histoire</div>
          <h2>Une passion née de l&rsquo;envie de créer et de faire plaisir</h2>
          <p>
            Tout a commencé par mon envie de réaliser toujours de belles créations pour m&rsquo;évader, mais aussi plaire aux autres et leur faire plaisir. Petit à petit, je me suis enrichie de cette expérience et aujourd&rsquo;hui, je vous propose mes services.
          </p>
          <p>
            Maman de trois garçons et ancienne infirmière, j&rsquo;ai suivi <strong>deux formations professionnelles avec Body Cast School</strong> qui m&rsquo;ont permis d&rsquo;apprendre ce beau métier sur l&rsquo;art du moulage en 3D : la première pour mouler les petites mains et les petits pieds des bébés dès la naissance jusqu&rsquo;à 1 an, et la deuxième pour mouler les mains d&rsquo;une famille entière.
          </p>
          <p>
            Cela me permet de vous réaliser un large éventail de créations uniques pour garder un souvenir intemporel de chaque moment précieux : naissance, baptême, mariage, fête des mères, fête des pères, fête des grands-mères et bien d&rsquo;autres.
          </p>
        </div>
      </div>
    </section>

    <section className={clsx(styles.block, styles.altBlock)}>
      <div className={styles.container}>
        <div className={styles.secHead}>
          <div className={styles.script}>Savoir-faire</div>
          <h2>Un accompagnement tout en douceur</h2>
          <div className={styles.goldRule} />
        </div>
        <div className={styles.pillars3}>
          <div className={styles.pillar}>
            <div className={styles.pillarIcon}>🎓</div>
            <h3>Certifiée Body Cast School</h3>
            <p>
              Double formation professionnelle spécialisée nouveau-nés (0–1 an) et moulages couples &amp; familles, avec de l&rsquo;alginate naturel 100 % sûr pour la peau délicate de bébé.
            </p>
          </div>
          <div className={styles.pillar}>
            <div className={styles.pillarIcon}>⏳</div>
            <h3>Fait main &amp; délais soignés</h3>
            <p>
              Tout est unique et façonné à la main dans mon atelier : prévoyez <strong>2 à 4 semaines</strong> pour la réception de vos moulages et cadres, et <strong>1 semaine</strong> pour les cartes artisanales.
            </p>
          </div>
          <div className={styles.pillar}>
            <div className={styles.pillarIcon}>🏡</div>
            <h3>Atelier à Porcheville (78)</h3>
            <p>
              Je vous accueille chaleureusement chez moi sur rendez-vous au <strong>38 rue des Pressoirs, 78440 Porcheville</strong> (Yvelines). Samedis ponctuels possibles sur demande.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className={styles.block}>
      <div className={clsx(styles.container, styles.split)}>
        <div className={styles.aboutText}>
          <div className={styles.eyebrow}>Papeterie artisanale</div>
          <h2>Des cartes faites main pour toutes vos occasions</h2>
          <p>
            Je réalise également des cartes pour toutes sortes d&rsquo;occasions : souhaiter un anniversaire (jeune ou moins jeune), féliciter pour une naissance, faire plaisir, fêter la Saint-Valentin, la Bonne Année, un départ à la retraite, un bon rétablissement, présenter des condoléances ou accompagner un moulage en 3D.
          </p>
          <p>
            N&rsquo;hésitez pas à me contacter par e-mail à <a href="mailto:allaucreative@gmail.com">allaucreative@gmail.com</a> ou à prendre rendez-vous directement en ligne.
          </p>
          <div className={styles.actions}>
            <a className={styles.btnPrimary} href={routeUrl("/book-online")}>Prendre rendez-vous →</a>
            <a className={styles.btnOutline} href={routeUrl("/cartes-disponibles")}>Voir les cartes disponibles</a>
            <a className={styles.btnOutline} href="https://www.instagram.com/allaucreative/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className={styles.btnOutline} href={FB_URL} target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
        <div className={styles.aboutFrame}>
          <img
            src={IMG("8cfc736745034fed9c9b960555358833~mv2.jpg")}
            alt="Création artisanale Cadre LOVE AllauCreative"
            className={styles.loveImg}
          />
        </div>
      </div>
    </section>
  </div>
);

export default AllauApropos;
