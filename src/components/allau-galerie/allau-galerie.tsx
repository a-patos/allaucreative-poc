import React, { useState } from "react";
import type { FC } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-galerie.module.css";
export interface AllauGalerieProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }
import { AllauWatermarkLightbox } from "../../shared/allau-watermark-lightbox";
import type { WatermarkLightboxItem } from "../../shared/allau-watermark-lightbox";

const IMG = (id: string, w = 640, h = 640) =>
  mediaUrl(id);

const PHOTOS = [
  "1ee9cf_4d9ccc9577ac4d4bb59333fafee38e00~mv2.jpg",
  "1ee9cf_b818405ad6614e0b899ee086ee4252e5~mv2.jpg",
  "1ee9cf_7d4f905dbd674d94a3ec59baf9c684c8~mv2.jpg",
  "1ee9cf_1831fffbf3e447b5a264167bf3dc4760~mv2.jpg",
  "1ee9cf_edb1313b8ab64ae6b7f08fc3bb489f48~mv2.jpg",
  "1ee9cf_7bc8ba5f7ba9498083628267c5f932ca~mv2.jpg",
  "1ee9cf_0e136f944b0148029162aafcda6825d9~mv2.jpg",
  "1ee9cf_ca970167b6a248409f0c32f5371ed88a~mv2.jpg",
  "1ee9cf_531c76d990d54f43b5ad4dcf10276329~mv2.jpg",
  "1ee9cf_3d1d5a2ffa9344b390b7fae8f1956781~mv2.jpg",
  "1ee9cf_a50361cece0e49c3bac8d2fbe76d13bf~mv2.jpg",
  "1ee9cf_dcd835e7d5a24d4e88c7d6be84fc8823~mv2.jpg",
  "1ee9cf_7fab83a3fd104882877d49a4b002dea2~mv2.jpg",
  "1ee9cf_8bacbdaaa1e74553a43a7cca44fa0ce3~mv2.jpg",
  "1ee9cf_9e89cbc8c4b446a99ada300170f6ee02~mv2.jpg",
  "1ee9cf_7c8cba487a234f47a51c73fa4089b89c~mv2.jpg",
  "1ee9cf_c222fb4921ab4ff9b9f8a15b2bd8f472~mv2.jpg",
  "1ee9cf_2af5c15c2b184604a7d4c59bef0c387a~mv2.jpg",
  "1ee9cf_3bdff2016882493f88e1e7d3a2bfd1f0~mv2.jpg",
  "1ee9cf_af0c65a657ed462aa487db769969d729~mv2.jpg",
  "1ee9cf_b4b5f238b26b43de920b2ff2a098e8ca~mv2.jpg",
  "1ee9cf_2c0a5fdfc991483491eccd8f086dc0ce~mv2.jpg",
  "1ee9cf_1632038cfaa5459bbae40f2824e79939~mv2.jpg",
  "1ee9cf_c99e19b2464c40e389e6cf272ee7b291~mv2.jpg",
  "1ee9cf_9d562ff9afd1449c9caf82bfe7c06913~mv2.jpg",
  "1ee9cf_610a49f16c0b4c99be621d8c92e61a9b~mv2.jpg",
];

const GAL_ITEMS: WatermarkLightboxItem[] = PHOTOS.map((p) => ({
  url: IMG(p, 1400, 1400),
}));

const AllauGalerie: FC<AllauGalerieProps> = ({ id, className, direction }) => {
  const [lbIdx, setLbIdx] = useState<number | null>(null);

  return (
    <div id={id} dir={direction} className={clsx("allau-galerie", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Porcheville · Yvelines (78)</div>
        <h1>Galerie de mes créations</h1>
        <p>
          Cliquez sur une photo pour l&rsquo;ouvrir en grand. Toutes mes photographies sont protégées par filigrane © AllauCreative.
        </p>
      </section>

      <section className={styles.block}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {PHOTOS.map((p, idx) => (
              <button
                key={p}
                type="button"
                className={styles.card}
                onClick={() => setLbIdx(idx)}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={"Agrandir la création " + (idx + 1)}
              >
                <img
                  src={IMG(p, 640, 640)}
                  alt={"Création moulage 3D AllauCreative " + (idx + 1)}
                  loading="lazy"
                  draggable={false}
                />
              </button>
            ))}
          </div>
          <div className={styles.ctaRow}>
            <a className={styles.btnPrimary} href={routeUrl("/book-online")}>Réserver votre séance →</a>
            <a className={styles.btnOutline} href={routeUrl("/moulage-3d")}>Voir les tarifs &amp; créations</a>
          </div>
        </div>
      </section>

      <AllauWatermarkLightbox
        items={GAL_ITEMS}
        index={lbIdx}
        mode="gal"
        onClose={() => setLbIdx(null)}
        onChangeIndex={setLbIdx}
      />
    </div>
  );
};

export default AllauGalerie;
