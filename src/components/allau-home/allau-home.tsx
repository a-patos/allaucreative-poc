import React, { useState } from "react";
import type { FC, FormEvent } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-home.module.css";
export interface AllauHomeProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }

const IMG = (id: string, w = 640, h = 640) =>
  mediaUrl(id);

type UniversLink = { href: string; label: string };
type UniversItem = {
  img: string;
  alt: string;
  price: string;
  title: string;
  desc: string;
  links: UniversLink[];
};

const UNIVERS: UniversItem[] = [
  {
    img: IMG("df69d30e162543feb6c5aa418a473500~mv2.jpg"),
    alt: "Bébés et enfants — moulages 3D AllauCreative",
    price: "Dès 70 €",
    title: "Bébés & Enfants",
    desc: "Mains, pieds, cadres souvenirs, fleurs séchées ou boules en verre dès la naissance.",
    links: [{ href: routeUrl("/moulage-3d"), label: "Voir les tarifs →" }],
  },
  {
    img: IMG("f74309db6df3427da0035d54539d3c18~mv2.jpg"),
    alt: "Couples et familles — mains enlacées AllauCreative",
    price: "Dès 200 €",
    title: "Couples & Familles",
    desc: "Mains enlacées sur support bois, socle en plâtre ou sous cloche en verre.",
    links: [{ href: routeUrl("/moulage-3d"), label: "Voir les tarifs →" }],
  },
  {
    img: IMG("b818405ad6614e0b899ee086ee4252e5~mv2.jpg"),
    alt: "Moulage grossesse ventre et buste AllauCreative",
    price: "Dès 300 €",
    title: "Moulage Grossesse",
    desc: "Buste ou ventre dès le 7e mois, finition feuille d’or, drapé ou nacrée.",
    links: [{ href: routeUrl("/book-online"), label: "Réserver / devis →" }],
  },
  {
    img: IMG("36437cf9a3ad4863b7903fcac3bc81f9~mv2.jpg"),
    alt: "Cadre Lettre Prénom et bon cadeau AllauCreative",
    price: "Dès 60 € · Jumeaux 80 €",
    title: "Cadres Prénom & Bons Cadeaux",
    desc: "Cadre lettre naissance personnalisé ou carte cadeau prête à offrir.",
    links: [
      { href: routeUrl("/about-3"), label: "Cadre prénom →" },
      { href: routeUrl("/gift-card"), label: "Bon cadeau →" },
    ],
  },
];

const STEPS = [
  { n: "1", t: "Réservation", d: "Vous choisissez votre créneau en ligne à l’atelier de Porcheville (Yvelines). Samedis ponctuels sur demande." },
  { n: "2", t: "Prise d’empreinte", d: "15 à 60 min à l’alginate naturel hypoallergénique, choix des couleurs et finitions sur place." },
  { n: "3", t: "Atelier & finitions", d: "Coulage plâtre haute précision, séchage et patine nacrée faits main (2 à 4 semaines)." },
  { n: "4", t: "Retrait à l’atelier", d: "Vous venez récupérer votre sculpture prête à traverser les années." },
];

const AllauHome: FC<AllauHomeProps> = ({ id, className, direction }) => {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [sentWa, setSentWa] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const p = prenom.trim();
    const em = email.trim();
    const m = msg.trim();
    if (!p || !em || !m) {
      setError("Merci de remplir votre prénom, votre e-mail et votre message.");
      return;
    }
    setError("");
    const fullName = (p + " " + nom.trim()).trim();
    const body = "Bonjour Laureline,\n\nDe : " + fullName + " (" + em + ")\n\n" + m + "\n";
    const mailto = "mailto:allaucreative@gmail.com?subject=" + encodeURIComponent("Contact AllauCreative - " + fullName) + "&body=" + encodeURIComponent(body);
    const wa = "https://wa.me/33613340094?text=" + encodeURIComponent(body);
    setSentWa(wa);
    window.location.href = mailto;
  };

  return (
    <div id={id} dir={direction} className={clsx("allau-home", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.heroIn}>
          <div>
            <div className={styles.eyebrow}>Porcheville · Yvelines (78)</div>
            <div className={styles.heroScript}>Empreintes et sculptures corporelles</div>
            <h1 className={styles.heroTitle}>Immortalisez vos plus beaux moments grâce au moulage 3D</h1>
            <p className={styles.heroDesc}>
              Dans mon atelier chaleureux à Porcheville, je réalise à la main vos empreintes 3D de bébés dès la naissance, ventres de grossesse, couples et familles. Un savoir-faire artisanal allié à la douceur d&rsquo;une ancienne infirmière.
            </p>
            <div className={styles.heroActions}>
              <a className={clsx(styles.btn, styles.btnPrimary)} href={routeUrl("/book-online")}>Réserver une séance</a>
              <a className={clsx(styles.btn, styles.btnOutline)} href={routeUrl("/gift-card")}>Offrir une carte cadeau</a>
            </div>
            <div className={styles.trustRow}>
              <span><strong>Alginate naturel</strong> 100 % sûr nouveau-né</span>
              <span><strong>Body Cast School</strong> certifiée</span>
              <span><strong>Couleurs &amp; finitions</strong> incluses</span>
            </div>
          </div>

          <div className={styles.polaroidStage} aria-label="Réalisations AllauCreative">
            <div className={clsx(styles.polaroid, styles.pLeft)}>
              <div className={styles.polaroidImgWrap}>
                <img src={IMG("b818405ad6614e0b899ee086ee4252e5~mv2.jpg", 520, 520)} alt="Moulage grossesse buste AllauCreative" />
              </div>
              <div className={styles.polaroidCap}>Grossesse</div>
            </div>
            <div className={clsx(styles.polaroid, styles.pMain)}>
              <div className={styles.polaroidImgWrap}>
                <img src={IMG("4d910c4d7aba4941afbfc16076bfec5d~mv2.jpg", 640, 640)} alt="Cadre souvenirs bébé 25x25 AllauCreative" />
              </div>
              <div className={styles.polaroidCap}>Naissance &amp; Bébé</div>
            </div>
            <div className={clsx(styles.polaroid, styles.pRight)}>
              <div className={styles.polaroidImgWrap}>
                <img src={IMG("edff9bb5dca94160a6be9d8b14fac07b~mv2.jpg", 520, 520)} alt="Moulage mains couple AllauCreative" />
              </div>
              <div className={styles.polaroidCap}>Couple &amp; Famille</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.block} id="univers">
        <div className={styles.container}>
          <div className={styles.secHead}>
            <div className={styles.scriptKicker}>Mes créations</div>
            <h2>Quatre univers sur mesure, façonnés à la main</h2>
            <p>Des souvenirs lumineux et intemporels, présentés sur fond clair pour sublimer chaque détail et chaque pli de peau.</p>
            <div className={styles.goldRule} />
          </div>
          <div className={styles.cards4}>
            {UNIVERS.map((u) => (
              <article className={styles.uCard} key={u.title}>
                <div className={styles.uImg}>
                  <img src={u.img} alt={u.alt} />
                </div>
                <div className={styles.uBody}>
                  <div className={styles.uPrice}>{u.price}</div>
                  <h3>{u.title}</h3>
                  <p>{u.desc}</p>
                  {u.links.length > 1 ? (
                    <div className={styles.uLinks}>
                      {u.links.map((lk) => (
                        <a className={styles.uLink} href={lk.href} key={lk.href}>
                          {lk.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a className={styles.uLink} href={u.links[0].href}>
                      {u.links[0].label}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx(styles.block, styles.alt)} id="etapes">
        <div className={styles.container}>
          <div className={styles.secHead}>
            <div className={styles.scriptKicker}>Tout en douceur</div>
            <h2>Votre création en 4 étapes simples</h2>
            <div className={styles.goldRule} />
          </div>
          <div className={styles.steps4}>
            {STEPS.map((s) => (
              <div className={styles.stepBox} key={s.n}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.block} id="atelier">
        <div className={styles.container}>
          <div className={styles.aboutSplit}>
            <div className={styles.aboutFrame}>
              <img src={IMG("6d98c6ad4cd544a3b2bccb7b35264cda~mv2.jpg", 760, 760)} alt="Laureline Segrestan en atelier AllauCreative" />
            </div>
            <div className={styles.aboutText}>
              <div className={styles.eyebrow}>Derrière AllauCreative</div>
              <h2>Laureline, ancienne infirmière et artiste en moulage 3D</h2>
              <p>
                Maman de trois garçons et ancienne infirmière, j&rsquo;ai choisi de mettre ma douceur, mon sens du détail et ma patience au service du moulage corporel. Formée deux fois auprès de la <strong>Body Cast School</strong> (nouveau-nés dès la naissance et familles), je vous accueille sur rendez-vous au <strong>38 rue des Pressoirs à Porcheville (78)</strong>.
              </p>
              <p>
                Si aucun créneau en ligne ne vous convient, écrivez-moi : je pourrai exceptionnellement ouvrir certains samedis pour vous accommoder.
              </p>
              <div className={styles.heroActions}>
                <a className={clsx(styles.btn, styles.btnPrimary)} href={routeUrl("/book-online")}>Prendre rendez-vous</a>
                <a className={clsx(styles.btn, styles.btnOutline)} href={routeUrl("/a-propos")}>Découvrir mon parcours</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={clsx(styles.block, styles.ivory)} id="contact">
        <div className={styles.container}>
          <div className={styles.secHead}>
            <div className={styles.scriptKicker}>À votre écoute</div>
            <h2>Me contacter &amp; venir à l&rsquo;atelier</h2>
            <div className={styles.goldRule} />
          </div>

          <div className={styles.contactSplit}>
            <div className={styles.contactBox}>
              <h3>Atelier AllauCreative</h3>
              <p className={styles.contactIntro}>Prise d&rsquo;empreintes uniquement sur rendez-vous à Porcheville (proche Mantes-la-Jolie, Yvelines).</p>
              <p className={styles.contactLine}><strong>📍 Adresse :</strong> 38 rue des Pressoirs, 78440 Porcheville</p>
              <p className={styles.contactLine}><strong>📧 E-mail :</strong> <a href="mailto:allaucreative@gmail.com">allaucreative@gmail.com</a></p>
              <p className={styles.contactLine}><strong>📞 Téléphone :</strong> <a href="tel:+33613340094">06 13 34 00 94</a></p>
              <div className={styles.contactBtns}>
                <a className={clsx(styles.btn, styles.btnOutline)} href="https://maps.google.com/?q=38+rue+des+Pressoirs+78440+Porcheville" target="_blank" rel="noopener noreferrer">
                  Voir sur Google Maps →
                </a>
                <a className={clsx(styles.btn, styles.btnPrimary)} href="https://wa.me/33613340094" target="_blank" rel="noopener noreferrer">
                  Écrire sur WhatsApp
                </a>
              </div>
              <div className={styles.reviewBanner}>
                <div className={styles.reviewStars}>★★★★★</div>
                <div className={styles.reviewTitle}>Avis clients Google vérifiés</div>
                <div className={styles.reviewText}>
                  Douceur, patience avec les bébés et finitions soignées.{" "}
                  <a href="https://www.google.com/search?q=AllauCreative+Porcheville+avis" target="_blank" rel="noopener noreferrer">
                    Lire vos avis sur Google →
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.contactBox}>
              <h3>Envoyer un message</h3>
              <p className={styles.contactIntro}>Une question sur un moulage, un devis grossesse ou un créneau du samedi ?</p>
              <form onSubmit={onSubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="ac-hm-prenom">Prénom *</label>
                    <input id="ac-hm-prenom" type="text" required placeholder="Votre prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="ac-hm-nom">Nom</label>
                    <input id="ac-hm-nom" type="text" placeholder="Votre nom" value={nom} onChange={(e) => setNom(e.target.value)} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="ac-hm-email">E-mail *</label>
                  <input id="ac-hm-email" type="email" required placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label htmlFor="ac-hm-msg">Votre message *</label>
                  <textarea id="ac-hm-msg" rows={4} required placeholder="Votre message (âge de bébé, type de moulage, disponibilités...)" value={msg} onChange={(e) => setMsg(e.target.value)} />
                </div>
                {error && <div className={styles.formError}>{error}</div>}
                <button type="submit" className={clsx(styles.btn, styles.btnPrimary, styles.btnFull)}>Envoyer mon message →</button>
                {sentWa && (
                  <div className={styles.formConfirm}>
                    <strong>✓ Message prêt !</strong> Votre messagerie va s&rsquo;ouvrir vers <em>allaucreative@gmail.com</em>.{" "}
                    <a href={sentWa} target="_blank" rel="noopener noreferrer">Envoyer aussi sur WhatsApp →</a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllauHome;
