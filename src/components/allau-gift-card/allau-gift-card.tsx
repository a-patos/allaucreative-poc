import React, { useState } from "react";
import type { FC, FormEvent } from "react";
import clsx from "clsx";
import { mediaUrl, routeUrl, normalizeRoute } from "../../shared/paths";
import styles from "./allau-gift-card.module.css";
export interface AllauGiftCardProps { id?: string; className?: string; direction?: "ltr" | "rtl"; }

const GIFT_IMG = mediaUrl("1ee9cf_36437cf9a3ad4863b7903fcac3bc81f9~mv2.jpg");
const AMOUNTS = ["60", "70", "100", "150", "200", "other"] as const;

const AllauGiftCard: FC<AllauGiftCardProps> = ({ id, className, direction }) => {
  const [selectedAmt, setSelectedAmt] = useState<string>("100");
  const [customAmt, setCustomAmt] = useState("");
  const [forWho, setForWho] = useState<"other" | "self">("other");
  const [delivery, setDelivery] = useState<"pdf" | "atelier">("pdf");
  const [destName, setDestName] = useState("");
  const [destEmail, setDestEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ text: string; mailto: string; wa: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const displayAmount = selectedAmt === "other" ? (customAmt.trim() || "...") + " €" : selectedAmt + " €";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const amtNum = selectedAmt === "other" ? customAmt.trim() : selectedAmt;
    if (!amtNum || isNaN(Number(amtNum)) || Number(amtNum) < 10) {
      setError("Veuillez indiquer un montant valide (minimum 10 €).");
      return;
    }
    if (!buyerName.trim() || !buyerEmail.trim()) {
      setError("Veuillez indiquer votre nom et votre adresse e-mail.");
      return;
    }
    if (forWho === "other" && !destName.trim()) {
      setError("Veuillez indiquer le prénom ou le nom du destinataire.");
      return;
    }
    setError("");
    const lines = [
      "Bonjour Laureline,",
      "",
      "Je souhaite commander une carte cadeau AllauCreative :",
      "- Montant : " + amtNum + " €",
      "- Destinataire : " + (forWho === "self" ? "Pour moi-même (" + buyerName.trim() + ")" : destName.trim()),
    ];
    if (forWho === "other" && destEmail.trim()) lines.push("- E-mail du destinataire : " + destEmail.trim());
    lines.push("- Mode de réception : " + (delivery === "pdf" ? "Version PDF par e-mail" : "Bon papier à retirer à l'atelier (Porcheville)"));
    if (message.trim()) lines.push("- Message personnalisé : « " + message.trim() + " »");
    lines.push("", "Mes coordonnées :", "- Nom : " + buyerName.trim(), "- E-mail : " + buyerEmail.trim());
    if (buyerPhone.trim()) lines.push("- Téléphone : " + buyerPhone.trim());
    lines.push("", "Merci beaucoup !");

    const text = lines.join("\n");
    const mailto = "mailto:allaucreative@gmail.com?subject=" + encodeURIComponent("Commande carte cadeau " + amtNum + " € — " + buyerName.trim()) + "&body=" + encodeURIComponent(text);
    const wa = "https://wa.me/33613340094?text=" + encodeURIComponent(text);
    setResult({ text, mailto, wa });
    setCopied(false);
    window.location.href = mailto;
  };

  const copySummary = () => {
    if (!result) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(result.text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  return (
    <div id={id} dir={direction} className={clsx("allau-gift-card", styles.root, className)}>
      <section className={styles.hero}>
        <div className={styles.script}>Un cadeau chargé d&rsquo;émotion</div>
        <h1>Offrir une carte cadeau AllauCreative</h1>
        <p>Naissance, baptême, mariage, fête des mères ou anniversaire : offrez un souvenir 3D unique, façonné à la main à l&rsquo;atelier de Porcheville (78).</p>
      </section>

      <section className={styles.grid}>
        <div>
          <div className={styles.previewCard}>
            <div className={styles.imgWrap}>
              <img src={GIFT_IMG} alt="Carte cadeau AllauCreative — moulage 3D à Porcheville" />
              <div className={styles.badgeAmt}>{displayAmount}</div>
            </div>
            <div className={styles.previewCaption}>
              <div className={styles.previewLine}>
                {forWho === "other" && destName.trim() ? "Pour " + destName.trim() : "Carte cadeau AllauCreative"}
              </div>
              <div className={styles.previewMsg}>
                {message.trim()
                  ? "« " + message.trim() + " »"
                  : "Valable sur l'ensemble des séances de moulage 3D, cadres souvenirs et créations de l'atelier."}
              </div>
            </div>
          </div>

          <div className={styles.stepsCard}>
            <h3>Comment ça marche ?</h3>
            <ol className={styles.stepsList}>
              <li><strong>Choisissez le montant</strong> (de 60 € à 200 €, ou un montant libre).</li>
              <li><strong>Recevez votre bon</strong> en version PDF par e-mail ou en bon papier à retirer à Porcheville.</li>
              <li><strong>Règlement simple sans frais</strong> (virement, CB ou espèces au retrait), puis le bénéficiaire choisit librement sa date sur l&rsquo;agenda en ligne.</li>
            </ol>
          </div>
        </div>

        <div className={styles.formCard}>
          <h2>Personnaliser votre carte cadeau</h2>
          <p className={styles.formSub}>Remplissez ces quelques informations : votre demande est transmise directement à Laureline.</p>

          <form onSubmit={onSubmit} noValidate>
            <div className={styles.field}>
              <label>1. Montant du cadeau *</label>
              <div className={styles.pills}>
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={clsx(styles.pill, selectedAmt === a && styles.pillActive)}
                    onClick={() => setSelectedAmt(a)}
                  >
                    {a === "other" ? "Autre" : a + " €"}
                  </button>
                ))}
              </div>
              {selectedAmt === "other" && (
                <div className={styles.customWrap}>
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    step={5}
                    placeholder="Montant personnalisé en € (ex. 120)"
                    value={customAmt}
                    onChange={(e) => setCustomAmt(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className={styles.field}>
              <label>2. Pour qui est cette carte ?</label>
              <div className={styles.radioRow}>
                <button type="button" className={clsx(styles.radioOpt, forWho === "other" && styles.radioActive)} onClick={() => setForWho("other")}>
                  Pour quelqu&rsquo;un d&rsquo;autre
                </button>
                <button type="button" className={clsx(styles.radioOpt, forWho === "self" && styles.radioActive)} onClick={() => setForWho("self")}>
                  Pour moi-même
                </button>
              </div>
            </div>

            {forWho === "other" && (
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label htmlFor="ac-gc-dname">Prénom / nom du destinataire *</label>
                  <input id="ac-gc-dname" type="text" placeholder="Ex. Camille &amp; Thomas" value={destName} onChange={(e) => setDestName(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label htmlFor="ac-gc-dmail">E-mail du destinataire (optionnel)</label>
                  <input id="ac-gc-dmail" type="email" placeholder="Pour un envoi direct" value={destEmail} onChange={(e) => setDestEmail(e.target.value)} />
                </div>
              </div>
            )}

            <div className={styles.field}>
              <label>3. Mode de réception souhaité</label>
              <div className={styles.radioRow}>
                <button type="button" className={clsx(styles.radioOpt, delivery === "pdf" && styles.radioActive)} onClick={() => setDelivery("pdf")}>
                  PDF par e-mail
                </button>
                <button type="button" className={clsx(styles.radioOpt, delivery === "atelier" && styles.radioActive)} onClick={() => setDelivery("atelier")}>
                  Bon papier à l&rsquo;atelier
                </button>
              </div>
            </div>

            <div className={styles.row2}>
              <div className={styles.field}>
                <label htmlFor="ac-gc-bname">Votre prénom &amp; nom *</label>
                <input id="ac-gc-bname" type="text" required placeholder="Votre nom complet" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
              </div>
              <div className={styles.field}>
                <label htmlFor="ac-gc-bmail">Votre e-mail *</label>
                <input id="ac-gc-bmail" type="email" required placeholder="vous@exemple.fr" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="ac-gc-bphone">Votre téléphone (optionnel)</label>
              <input id="ac-gc-bphone" type="tel" placeholder="06 ..." value={buyerPhone} onChange={(e) => setBuyerPhone(e.target.value)} />
            </div>

            <div className={styles.field}>
              <label htmlFor="ac-gc-msg">Message personnalisé (optionnel)</label>
              <textarea id="ac-gc-msg" rows={3} placeholder="Un petit mot doux à inscrire sur la carte cadeau..." value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>

            {error && <div className={styles.errBox}>{error}</div>}

            <button type="submit" className={styles.submitBtn}>Commander cette carte cadeau</button>
            <div className={styles.note}>
              Aucun paiement immédiat sur le site · Laureline vous confirme votre carte cadeau sous 24h par e-mail ou WhatsApp.
            </div>
          </form>

          {result && (
            <div className={styles.resultBox}>
              <strong>✓ Votre demande de carte cadeau est prête !</strong>
              <div>Votre messagerie s&rsquo;est ouverte vers <em>allaucreative@gmail.com</em>. Vous pouvez aussi l&rsquo;envoyer directement sur WhatsApp ou copier le récapitulatif :</div>
              <div className={styles.resultActions}>
                <a className={styles.waBtn} href={result.wa} target="_blank" rel="noopener noreferrer">Envoyer sur WhatsApp →</a>
                <a className={styles.mailBtn} href={result.mailto}>Ouvrir mon e-mail</a>
                <button type="button" className={styles.copyBtn} onClick={copySummary}>
                  {copied ? "Copié ✓" : "Copier le texte"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AllauGiftCard;
