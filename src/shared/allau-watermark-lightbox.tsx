import React, { useEffect, useRef, useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import styles from "./allau-watermark-lightbox.module.css";

export type WatermarkLightboxItem = {
  url: string;
  num?: string;
  cat?: string;
};

type Props = {
  items: WatermarkLightboxItem[];
  index: number | null;
  mode: "gal" | "carte";
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
};

export const AllauWatermarkLightbox: FC<Props> = ({
  items,
  index,
  mode,
  onClose,
  onChangeIndex,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  const current = index !== null && items[index] ? items[index] : null;

  useEffect(() => {
    if (index === null || !items.length) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onChangeIndex((index - 1 + items.length) % items.length);
      else if (e.key === "ArrowRight") onChangeIndex((index + 1) % items.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onChangeIndex]);

  useEffect(() => {
    if (!current) return;
    setFallback(false);
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const cv = canvasRef.current;
      if (!cv) return;
      const ctx = cv.getContext("2d");
      if (!ctx) {
        setFallback(true);
        return;
      }
      try {
        const maxW = Math.min(1200, Math.floor(window.innerWidth * 0.86));
        const maxH = Math.min(900, Math.floor(window.innerHeight * 0.74));
        const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
        const w = Math.max(240, Math.round(img.naturalWidth * ratio));
        const h = Math.max(200, Math.round(img.naturalHeight * ratio));
        cv.width = w;
        cv.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((-26 * Math.PI) / 180);
        const fs = Math.max(18, Math.round(Math.min(w, h) / 20));
        ctx.font = `600 ${fs}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
        ctx.strokeStyle = "rgba(14, 79, 120, 0.22)";
        ctx.lineWidth = 1;
        const stepX = fs * 12;
        const stepY = fs * 7;
        for (let y = -h; y <= h; y += stepY) {
          for (let x = -w; x <= w; x += stepX) {
            ctx.strokeText("© AllauCreative", x, y);
            ctx.fillText("© AllauCreative", x, y);
          }
        }
        ctx.restore();

        ctx.save();
        const sigFs = Math.max(13, Math.round(w / 42));
        ctx.font = `600 ${sigFs}px Georgia, serif`;
        ctx.textAlign = "right";
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.shadowColor = "rgba(14, 79, 120, 0.65)";
        ctx.shadowBlur = 4;
        ctx.fillText("© AllauCreative — allaucreative.fr", w - 14, h - 14);
        ctx.restore();

        if (mode === "carte" && current.num) {
          ctx.save();
          ctx.fillStyle = "rgba(14, 79, 120, 0.92)";
          ctx.fillRect(14, 14, 96, 34);
          ctx.strokeStyle = "#E7D4B1";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(14, 14, 96, 34);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "600 15px Montserrat, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(current.num, 62, 36);
          ctx.restore();
        }
      } catch {
        setFallback(true);
      }
    };
    img.onerror = () => {
      if (!cancelled) setFallback(true);
    };
    img.src = current.url;
    return () => {
      cancelled = true;
    };
  }, [current, mode]);

  if (index === null || !current) return null;

  const counterText =
    (mode === "carte" && current.num ? `Carte ${current.num} · ` : "") +
    `${index + 1} / ${items.length}`;

  const cardNum = current.num || "";
  const mailSubject = encodeURIComponent(`Commande Carte Artisanale ${cardNum} — AllauCreative`);
  const mailBody = encodeURIComponent(
    [
      "Bonjour Laureline,",
      "",
      `Je souhaite commander la carte artisanale ${cardNum}${current.cat ? ` (${current.cat})` : ""}.`,
      "",
      "Merci !",
    ].join("\n")
  );

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={mode === "carte" ? `Agrandissement Carte ${cardNum}` : "Agrandissement création"}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.bar}>
        <span className={styles.count}>{counterText}</span>
        <button type="button" className={styles.close} aria-label="Fermer" onClick={onClose}>
          ✕
        </button>
      </div>

      {items.length > 1 && (
        <button
          type="button"
          className={clsx(styles.nav, styles.prev)}
          aria-label="Photo précédente"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((index - 1 + items.length) % items.length);
          }}
        >
          ‹
        </button>
      )}

      <div className={styles.stage} onContextMenu={(e) => e.preventDefault()}>
        {!fallback ? (
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            aria-label={mode === "carte" ? `Carte artisanale ${cardNum} protégée © AllauCreative` : "Création moulage 3D protégée © AllauCreative"}
          />
        ) : (
          <div className={styles.fallbackWrap}>
            <img
              src={current.url}
              alt={mode === "carte" ? `Carte artisanale ${cardNum}` : "Création moulage 3D AllauCreative"}
              className={styles.fallbackImg}
              draggable={false}
            />
            {mode === "carte" && current.num && (
              <span className={styles.fallbackBadge}>{current.num}</span>
            )}
          </div>
        )}
      </div>

      {items.length > 1 && (
        <button
          type="button"
          className={clsx(styles.nav, styles.next)}
          aria-label="Photo suivante"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((index + 1) % items.length);
          }}
        >
          ›
        </button>
      )}

      <div className={styles.foot}>
        {mode === "carte" ? (
          <>
            <a
              className={styles.btnEm}
              href={`mailto:allaucreative@gmail.com?subject=${mailSubject}&body=${mailBody}`}
            >
              Commander la carte {cardNum} par e-mail →
            </a>
            <a
              className={styles.btnWa}
              href={`https://wa.me/33613340094?text=${mailBody}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Commander sur WhatsApp
            </a>
          </>
        ) : (
          <span>© AllauCreative — Créations artisanales protégées · Porcheville (78)</span>
        )}
      </div>
    </div>
  );
};
