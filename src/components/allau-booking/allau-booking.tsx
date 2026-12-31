import React, { useEffect, useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-booking.module.css";
export interface AllauBookingProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }

const CAL = "https://calendar.app.google/nfJTWZrFtnFXTGE79";
const IMG = (id: string) =>
  mediaUrl(id);

type Service = { id: string; title: string; dur: string; price: string; img: string; };

const SERVICES: Service[] = [
  { id: "a254452b", title: "Cadre fleurs 25x25cm", dur: "30 min", price: "150 €", img: "ce81f4d2d5934cb4870d67c04526080d~mv2.jpg" },
  { id: "113df3c9", title: "Cadre souvenirs 25x25", dur: "30 min", price: "120 €", img: "4d910c4d7aba4941afbfc16076bfec5d~mv2.jpg" },
  { id: "0a29ccb8", title: "Cadre souvenirs 1 empreinte", dur: "30 min", price: "70 €", img: "df69d30e162543feb6c5aa418a473500~mv2.jpg" },
  { id: "a933c888", title: "Cadre souvenirs 30x40cm ou 35x35cm", dur: "30 min", price: "Dès 150 €", img: "2af4c45985ba41b8aaca729ad2c9f98a~mv2.jpg" },
  { id: "02250d29", title: "Cadre LOVE", dur: "30 min", price: "200 €", img: "8cfc736745034fed9c9b960555358833~mv2.jpg" },
  { id: "86754c67", title: "Cadre Lettre Prénom", dur: "15 min", price: "60 €", img: "36437cf9a3ad4863b7903fcac3bc81f9~mv2.jpg" },
  { id: "6903e5b0", title: "Cadre prénom jumeaux/jumelles 30x30", dur: "15 min", price: "80 €", img: "dcd835e7d5a24d4e88c7d6be84fc8823~mv2.jpg" },
  { id: "a1b966ea", title: "Love Palette", dur: "30 min", price: "220 €", img: "661811236dcd4169839e4123f05286ad~mv2.jpg" },
  { id: "5bd4bcc5", title: "Famille Palette", dur: "60 min", price: "Dès 280 €", img: "83b79858b7654d2d96e0785716a6d5d5~mv2.jpg" },
  { id: "37a25587", title: "Plateau fratrie", dur: "30 min", price: "120 €", img: "2af5c15c2b184604a7d4c59bef0c387a~mv2.jpg" },
  { id: "3711875c", title: "Moulage enfant", dur: "30 min", price: "70 €", img: "4d9ccc9577ac4d4bb59333fafee38e00~mv2.jpg" },
  { id: "d92e0de4", title: "Moulage unique", dur: "30 min", price: "70 € à 170 €", img: "e180b9715b4d4acabf886093810bb490~mv2.jpg" },
  { id: "8905c349", title: "Moulage grossesse ventre", dur: "60 min", price: "Sur devis", img: "1831fffbf3e447b5a264167bf3dc4760~mv2.jpg" },
  { id: "1acff694", title: "Moulage grossesse buste", dur: "60 min", price: "Dès 300 €", img: "b818405ad6614e0b899ee086ee4252e5~mv2.jpg" },
  { id: "84e091e8", title: "Moulage couple", dur: "30 min", price: "200 €", img: "edff9bb5dca94160a6be9d8b14fac07b~mv2.jpg" },
  { id: "9d8a71ea", title: "Moulage famille", dur: "60 min", price: "Dès 220 €", img: "f74309db6df3427da0035d54539d3c18~mv2.jpg" },
  { id: "921456fe", title: "Empreinte visage", dur: "45 min", price: "Sur devis", img: "2128d126182c403594463829090a00f5~mv2.jpg" },
  { id: "724afa51", title: "Moulage sur DEVIS", dur: "45 min", price: "Sur devis", img: "7b5bd34ad68d440ea82e3a8bb69e0020~mv2.jpg" },
];

const AllauBooking: FC<AllauBookingProps> = ({ id, className, direction }) => {
  const [active, setActive] = useState<Service | null>(null);
  const [copied, setCopied] = useState(false);

  const summary = active ? active.title + " (" + active.dur + " — " + active.price + ")" : "";

  const copyText = (text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => setCopied(true)).catch(() => setCopied(false));
    }
  };

  const openService = (svc: Service) => {
    setActive(svc);
    setCopied(false);
    copyText(svc.title + " (" + svc.dur + " — " + svc.price + ")");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div id={id} dir={direction} className={clsx("allau-booking", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Agenda de l&rsquo;atelier · Porcheville (78)</div>
        <h1>Réserver votre séance de moulage 3D à Porcheville (78)</h1>
        <p>Délai : 2 à 4 semaines — Retrait à l&rsquo;atelier — Règlement CB ou espèces sur place</p>
      </section>

      <section className={styles.gridWrap}>
        <div className={styles.grid3}>
          {SERVICES.map((svc) => (
            <article className={styles.card} key={svc.id}>
              <button type="button" className={styles.mediaBtn} onClick={() => openService(svc)} aria-label={"Réserver : " + svc.title}>
                <img src={IMG(svc.img)} alt={svc.title} loading="lazy" />
              </button>
              <div className={styles.body}>
                <h3>{svc.title}</h3>
                <div className={styles.chips}>
                  <span>⏱ {svc.dur}</span>
                  <span className={styles.priceChip}>💶 {svc.price}</span>
                </div>
                <button type="button" className={styles.bookBtn} onClick={() => openService(svc)}>Réserver</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {active && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="ac-bk-title" onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <div className={styles.box}>
            <button type="button" className={styles.closeBtn} aria-label="Fermer" onClick={() => setActive(null)}>✕</button>
            <div className={styles.top}>
              <div className={styles.thumb}><img src={IMG(active.img)} alt={active.title} /></div>
              <div>
                <div className={styles.kicker}>Prestation sélectionnée</div>
                <h2 id="ac-bk-title" className={styles.modalTitle}>{active.title}</h2>
                <div className={styles.modalChips}><span>⏱ {active.dur}</span><span>💶 {active.price}</span></div>
              </div>
            </div>
            <div className={styles.status}>
              {copied ? "✅ « " + active.title + " » copié automatiquement dans votre presse-papiers !" : "📋 Prestation prête — cliquez sur Copier si besoin."}
            </div>
            <div className={styles.copyRow}>
              <input type="text" readOnly value={summary} aria-label="Nom de la prestation à coller" />
              <button type="button" className={styles.copyBtn} onClick={() => copyText(summary)}>{copied ? "✅ Copié" : "Copier"}</button>
            </div>
            <p className={styles.hint}>
              Dans Google Agenda, choisissez votre créneau puis faites simplement <strong>Coller</strong> (Ctrl+V ou appui long) dans le champ <strong>Commentaire / Prestation</strong>.
            </p>
            <a className={styles.goBtn} href={CAL} target="_blank" rel="noopener noreferrer" onClick={() => copyText(summary)}>Choisir mon créneau dans Google Agenda →</a>
            <a className={styles.waLink} href={"https://wa.me/33613340094?text=" + encodeURIComponent("Bonjour Laureline, je souhaite réserver : " + summary)} target="_blank" rel="noopener noreferrer">
              Besoin d&rsquo;un samedi ou d&rsquo;une info ? Écrire sur WhatsApp →
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllauBooking;
