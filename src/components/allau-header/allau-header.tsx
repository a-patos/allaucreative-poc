import React, { useEffect, useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-header.module.css";
export interface AllauHeaderProps { id?: string; className?: string; direction?: "ltr" | "rtl"; currentPath?: string; }

const LOGO = mediaUrl("1ee9cf_a8aa9dab701344af807d52c8f8df2ec1~mv2.png");
const WA_HREF = "https://wa.me/33613340094?text=" + encodeURIComponent("Bonjour ! Je souhaite avoir des informations sur vos moulages 3D.");

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/moulage-3d", label: "Moulages & Tarifs" },
  { href: "/galerie", label: "Galerie" },
  { href: "/gift-card", label: "Carte cadeau" },
  { href: "/about-3-1", label: "Nouveautés" },
  { href: "/a-propos", label: "À propos" },
  { href: "/blog", label: "Blog" },
];

const MORE = [
  { href: "/about-3", label: "Cadre Lettre Prénom" },
  { href: "/cartes-disponibles", label: "Cartes artisanales" },
];

const AllauHeader: FC<AllauHeaderProps> = ({ id, className, direction, currentPath }) => {
  const [pathname, setPathname] = useState(currentPath ? normalizeRoute(currentPath) : "/");
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const syncPath = () => {
      const p = normalizeRoute(window.location.pathname || "/");
      setPathname(p === "/accueil" ? "/" : p);
    };
    syncPath();
    if (!document.getElementById("allau-gfonts")) {
      const link = document.createElement("link");
      link.id = "allau-gfonts";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600&display=swap";
      document.head.appendChild(link);
    }
    const onDocClick = () => setMoreOpen(false);
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <div id={id} dir={direction} className={clsx("allau-header", styles.root, className)}>
      <div className={styles.announce}>
        Atelier sur rendez-vous à <strong>Porcheville (78)</strong> · Empreintes 3D faites main dès la naissance · <strong>Réouverture le 4 janv. 2027</strong>
      </div>
      <header className={styles.hdr}>
        <div className={styles.hdrIn}>
          <a className={styles.brand} href={routeUrl("/")}>
            <img className={styles.brandLogo} src={LOGO} alt="AllauCreative" />
            <span>
              <span className={styles.brandName}>AllauCreative</span>
              <span className={styles.brandSub}>Moulage 3D · Porcheville (78)</span>
            </span>
          </a>

          <nav aria-label="Navigation principale">
            <ul className={styles.nav}>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={routeUrl(item.href)} className={clsx(styles.navLink, isActive(item.href) && styles.active)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className={clsx(styles.moreWrap, moreOpen && styles.moreOpen)}>
                <button
                  type="button"
                  className={styles.moreBtn}
                  aria-expanded={moreOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMoreOpen((v) => !v);
                  }}
                >
                  Plus ▾
                </button>
                <div className={styles.moreMenu}>
                  {MORE.map((item) => (
                    <a key={item.href} href={routeUrl(item.href)} className={clsx(styles.moreLink, isActive(item.href) && styles.activeMore)}>
                      {item.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </nav>

          <a className={styles.hdrCta} href={routeUrl("/book-online")}>Réserver une séance</a>

          <div className={styles.mobActions}>
            <a className={styles.mobCta} href={routeUrl("/book-online")}>Réserver</a>
            <button
              type="button"
              className={styles.burger}
              aria-label="Ouvrir le menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <div className={clsx(styles.drawer, drawerOpen && styles.drawerOpen)}>
        {[...NAV, ...MORE].map((item) => (
          <a
            key={item.href}
            href={routeUrl(item.href)}
            className={clsx(styles.drawerLink, isActive(item.href) && styles.drawerActive)}
            onClick={() => setDrawerOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a className={styles.drawerCta} href={routeUrl("/book-online")} onClick={() => setDrawerOpen(false)}>
          Réserver une séance
        </a>
        <div className={styles.drawerSocial}>
          <a href="https://www.instagram.com/allaucreative/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/people/AllauCreative/100063641944663/" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://wa.me/33613340094" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>

      <a
        className={styles.whatsappBtn}
        href={WA_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nous contacter sur WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="#FFFFFF" aria-hidden="true">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378l-1.994 5.944 6.15-1.966C9.728 31.028 12.748 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.336 22.594c-.39 1.1-1.932 2.014-3.168 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.972-7.826-6.81-8.064-7.126-.23-.316-1.924-2.562-1.924-4.886 0-2.324 1.218-3.466 1.65-3.94.432-.472.944-.59 1.258-.59.314 0 .628.002.904.016.29.014.678-.11 1.06.808.39.944 1.334 3.268 1.452 3.504.118.236.196.512.04.828-.158.316-.236.512-.472.788-.236.276-.496.616-.708.828-.236.236-.482.492-.208.964.276.472 1.224 2.02 2.628 3.272 1.806 1.61 3.328 2.11 3.8 2.346.472.236.748.196 1.024-.118.276-.316 1.18-1.378 1.494-1.85.314-.472.63-.394 1.062-.236.432.158 2.754 1.298 3.226 1.534.472.236.786.354.904.55.118.198.118 1.14-.272 2.24z" />
        </svg>
      </a>
    </div>
  );
};

export default AllauHeader;
