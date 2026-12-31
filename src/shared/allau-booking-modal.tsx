import React, { useEffect, useState } from "react";
import type { FC } from "react";
import styles from "./allau-booking-modal.module.css";

export const GOOGLE_CALENDAR_URL = "https://calendar.app.google/nfJTWZrFtnFXTGE79";

export type BookingModalService = {
  title: string;
  dur: string;
  price: string;
  img?: string;
};

type Props = {
  service: BookingModalService | null;
  onClose: () => void;
};

function copyToClipboard(txt: string, cb: (ok: boolean) => void): void {
  if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => cb(true)).catch(() => fallbackCopy(txt, cb));
  } else {
    fallbackCopy(txt, cb);
  }
}

function fallbackCopy(txt: string, cb: (ok: boolean) => void): void {
  try {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    cb(Boolean(ok));
  } catch {
    cb(false);
  }
}

export const AllauBookingModal: FC<Props> = ({ service, onClose }) => {
  const [autoCopied, setAutoCopied] = useState(false);
  const [btnCopied, setBtnCopied] = useState(false);

  const line = service ? `${service.title} (${service.dur} — ${service.price})` : "";

  useEffect(() => {
    if (!service) return;
    setAutoCopied(false);
    setBtnCopied(false);
    copyToClipboard(line, (ok) => {
      if (ok) setAutoCopied(true);
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [service, line, onClose]);

  if (!service) return null;

  const waUrl =
    "https://wa.me/33613340094?text=" +
    encodeURIComponent("Bonjour Laureline, je souhaite réserver : " + line);

  const handleCopy = () => {
    copyToClipboard(line, (ok) => {
      if (ok) {
        setBtnCopied(true);
        setAutoCopied(true);
        window.setTimeout(() => setBtnCopied(false), 2000);
      }
    });
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={"Réserver " + service.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.box}>
        <button type="button" className={styles.close} aria-label="Fermer" onClick={onClose}>
          ✕
        </button>
        <div className={styles.top}>
          {service.img && (
            <div className={styles.thumb}>
              <img src={service.img} alt={service.title} />
            </div>
          )}
          <div>
            <div className={styles.kicker}>Prestation sélectionnée</div>
            <h3 className={styles.title}>{service.title}</h3>
            <div className={styles.chips}>
              <span className={styles.chip}>⏱ {service.dur}</span>
              <span className={styles.chip}>💶 {service.price}</span>
            </div>
          </div>
        </div>
        <div className={styles.status}>
          {autoCopied
            ? `✅ « ${service.title} » copié automatiquement dans votre presse-papiers !`
            : "📋 Prestation prête — cliquez sur Copier si besoin."}
        </div>
        <div className={styles.copyRow}>
          <input type="text" readOnly value={line} aria-label="Référence de la prestation" />
          <button type="button" className={styles.copyBtn} onClick={handleCopy}>
            {btnCopied ? "✅ Copié" : "Copier"}
          </button>
        </div>
        <p className={styles.hint}>
          Dans Google Agenda, choisissez votre créneau puis faites simplement{" "}
          <strong>Coller</strong> (Ctrl+V ou appui long) dans le champ{" "}
          <strong>Commentaire / Prestation</strong>.
        </p>
        <a
          className={styles.go}
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            copyToClipboard(line, () => {});
            window.setTimeout(onClose, 300);
          }}
        >
          Choisir mon créneau dans Google Agenda →
        </a>
        <a className={styles.wa} href={waUrl} target="_blank" rel="noopener noreferrer">
          Besoin d&rsquo;un samedi ou d&rsquo;une info ? Écrire sur WhatsApp →
        </a>
      </div>
    </div>
  );
};
