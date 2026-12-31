import React, { useMemo, useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-blog.module.css";
export interface AllauBlogProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { BLOG_POSTS, CATEGORIES } from "./posts";
import type { BlogPost } from "./posts";

const FALLBACK_IMG = mediaUrl("1ee9cf_b818405ad6614e0b899ee086ee4252e5~mv2.jpg");

function coverUrl(id: string) {
  if (!id) return FALLBACK_IMG;
  const clean = id.replace(/^wix:image:\/\/v1\//, "").split("/")[0];
  return mediaUrl(clean);
}

function fmtDate(iso: string) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return iso.slice(0, 10);
  }
}

const AllauBlog: FC<AllauBlogProps> = ({ id, className, direction }) => {
  const [cat, setCat] = useState<string>("Tous Posts");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<BlogPost | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      if (cat !== "Tous Posts" && !p.cats.includes(cat)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  if (selected) {
    const paragraphs = (selected.content || selected.excerpt).split(/\n+/).map((s) => s.trim()).filter(Boolean);
    return (
      <div id={id} dir={direction} className={clsx("allau-blog", styles.root, className)}>
        <article className={styles.articleWrap}>
          <button type="button" className={styles.backBtn} onClick={() => setSelected(null)}>
            ← Retour aux articles du blog
          </button>
          <div className={styles.articleCard}>
            <div className={styles.articleMeta}>
              <span>{fmtDate(selected.date)}</span>
              <span>·</span>
              <span>{selected.min} min de lecture</span>
              {selected.cats.map((c) => (
                <span className={styles.catBadge} key={c}>{c}</span>
              ))}
            </div>
            <h1>{selected.title}</h1>
            {selected.img && (
              <div className={styles.articleHero}>
                <img src={coverUrl(selected.img)} alt={selected.title} />
              </div>
            )}
            <div className={styles.articleBody}>
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className={styles.articleCta}>
              <div>
                <strong>Envie de créer votre souvenir 3D à Porcheville ?</strong>
                <p>Réservez votre séance à l&rsquo;atelier ou offrez une carte cadeau personnalisée.</p>
              </div>
              <div className={styles.ctaBtns}>
                <a className={styles.btnPrimary} href={routeUrl("/book-online")}>Réserver une séance →</a>
                <a className={styles.btnOutline} href={routeUrl("/gift-card")}>Offrir une carte cadeau</a>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div id={id} dir={direction} className={clsx("allau-blog", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.script}>Le journal de l&rsquo;atelier</div>
        <h1>Blog AllauCreative</h1>
        <p>Conseils, coulisses de l&rsquo;atelier, idées de cadeaux de naissance et histoires de moulages corporels 3D dans les Yvelines (78).</p>
      </section>

      <section className={styles.block}>
        <div className={styles.container}>
          <div className={styles.toolbar}>
            <div className={styles.tabs}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={clsx(styles.tab, cat === c && styles.tabActive)}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className={styles.searchWrap}>
              <input
                type="search"
                placeholder="Rechercher un article..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Rechercher un article du blog"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>Aucun article ne correspond à votre recherche.</div>
          ) : (
            <div className={styles.grid}>
              {filtered.map((p) => (
                <article className={styles.card} key={p.id}>
                  <button
                    type="button"
                    className={styles.cardMedia}
                    onClick={() => { setSelected(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  >
                    <img src={coverUrl(p.img)} alt={p.title} loading="lazy" />
                  </button>
                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      <span>{fmtDate(p.date)}</span>
                      <span>· {p.min} min</span>
                    </div>
                    {p.cats.length > 0 && (
                      <div className={styles.cardCats}>
                        {p.cats.map((c) => <span className={styles.catBadge} key={c}>{c}</span>)}
                      </div>
                    )}
                    <h2>
                      <button
                        type="button"
                        className={styles.titleBtn}
                        onClick={() => { setSelected(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      >
                        {p.title}
                      </button>
                    </h2>
                    <p>{p.excerpt}</p>
                    <button
                      type="button"
                      className={styles.readBtn}
                      onClick={() => { setSelected(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    >
                      Lire l&rsquo;article →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AllauBlog;
