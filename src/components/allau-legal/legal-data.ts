export interface LegalPageContent {
  eyebrow: string;
  kicker: string;
  title: string;
  subtitle: string;
  bodyBlocks: string[];
}

export const LEGAL_PAGES: Record<"cgv" | "mentions-legales" | "politique-de-confidentialite", LegalPageContent> = {
  "cgv": {
    "eyebrow": "INFORMATIONS COMMERCIALES",
    "kicker": "Cadre de l’atelier",
    "title": "Conditions Générales de Vente",
    "subtitle": "En vigueur au 14 février 2025 · Réservations, créations sur mesure, délais et retrait à Porcheville.",
    "bodyBlocks": [
      "<h2>Article 1 — Préambule & Objet</h2><p>Les présentes CGV régissent les prestations proposées par AllauCreative (Laureline Segrestan, SIRET 97911633200011, 38 rue des Pressoirs, 78440 Porcheville) : création de moulages corporels 3D en plâtre, cadres personnalisés, cartes cadeaux et carterie artisanale.</p><h2>Article 2 — Commandes & Réservations</h2><p>Toute réservation ou commande implique l’acceptation sans réserve des présentes CGV. Le règlement intégral est effectué lors de la prise d’empreintes à l’atelier (ou à la commande pour les créations sans séance).</p><h2>Article 3 — Prix & Modalités de paiement</h2><p>Les tarifs sont indiqués en euros TTC. Les règlements sont acceptés par carte bancaire, virement ou espèces. Le choix des couleurs et patines des empreintes est inclus sans supplément.</p><h2>Article 4 — Délais & Retrait à l’atelier</h2><p>Chaque pièce étant coulée, séchée, poncée et patinée à la main, prévoir 2 à 4 semaines (environ 1 mois) pour les moulages 3D et cadres, et 1 semaine pour la carterie. Les moulages 3D et cadres sont remis en main propre à l’atelier de Porcheville (aucun envoi postal afin de préserver leur finesse).</p><h2>Article 5 — Droit de rétractation & Propriété intellectuelle</h2><p>Conformément à l’article L221-18 du Code de la consommation, un délai légal de 14 jours s’applique hors prestations déjà réalisées avec accord préalable et créations personnalisées sur mesure. Contact : allaucreative@gmail.com. Les créations demeurent la propriété d’AllauCreative jusqu’au règlement complet ; toute reproduction commerciale est interdite.</p><h2>Article 6 — Données personnelles & Litiges</h2><p>Les données collectées sont traitées conformément au RGPD. Les présentes CGV sont régies par le droit français ; en cas de litige, une solution amiable est recherchée avant toute saisine des tribunaux compétents.</p>"
    ]
  },
  "mentions-legales": {
    "eyebrow": "INFORMATIONS LÉGALES",
    "kicker": "Transparence & confiance",
    "title": "Mentions légales",
    "subtitle": "En vigueur au 14 février 2025 · AllauCreative — Porcheville (Yvelines).",
    "bodyBlocks": [
      "<h2>Éditeur du site</h2><p>Le site www.allaucreative.fr est édité par Laureline SEGRESTAN (nom commercial : AllauCreative), Entreprise Individuelle.</p><p>SIRET : 97911633200011 · TVA intracommunautaire : FR 52979116332.</p><p>Atelier & siège social : 38 rue des Pressoirs, 78440 Porcheville, France.</p><p>E-mail : allaucreative@gmail.com · Téléphone : 06 13 34 00 94 · Directrice de la publication : Laureline Segrestan.</p><h2>Hébergement</h2><p>Le site est hébergé par Wix.com Inc., 100 Gansevoort Street, New York, NY 10014, États-Unis (fr.wix.com · abuse@wix.com).</p><h2>Propriété intellectuelle</h2><p>L’ensemble des contenus du site (textes, photographies des sculptures, logo, graphismes et structure) est la propriété exclusive d’AllauCreative. Toute reproduction sans autorisation écrite préalable est interdite.</p><h2>Données personnelles (RGPD)</h2><p>Les données collectées lors d’une prise de rendez-vous ou d’une demande de contact servent exclusivement à organiser votre séance. Conformément au RGPD, vous pouvez exercer vos droits d’accès, rectification, effacement, limitation, portabilité et opposition en écrivant à allaucreative@gmail.com.</p><h2>Droit applicable</h2><p>Les présentes mentions légales sont régies par le droit français. Tout litige relève des tribunaux compétents du ressort du siège social d’AllauCreative.</p>"
    ]
  },
  "politique-de-confidentialite": {
    "eyebrow": "PROTECTION DES DONNÉES · RGPD",
    "kicker": "Respect de votre vie privée",
    "title": "Politique de confidentialité",
    "subtitle": "En vigueur au 1er janvier 2026 · AllauCreative — 38 rue des Pressoirs, 78440 Porcheville.",
    "bodyBlocks": [
      "<h2>1. Responsable du traitement</h2><p>Le site www.allaucreative.fr est édité par AllauCreative (Laureline Segrestan, SIRET 97911633200011), 38 rue des Pressoirs, 78440 Porcheville. Contact : allaucreative@gmail.com.</p><h2>2. Données collectées</h2><p>Nous collectons uniquement les données que vous fournissez volontairement lors d’une réservation, d’une commande de carte cadeau ou d’un message : nom, prénom, e-mail, téléphone et précisions utiles à votre création.</p><h2>3. Finalités et bases légales</h2><p>Vos données servent à organiser vos séances et créations (exécution du contrat), répondre à vos demandes (intérêt légitime), vous écrire avec votre accord (consentement) et respecter nos obligations comptables et légales.</p><h2>4. Hébergement et confidentialité</h2><p>Le site est hébergé sur Wix.com Ltd. Vos données personnelles ne sont jamais vendues ni cédées à des tiers commerciaux.</p><h2>5. Durée de conservation</h2><p>Les données clients sont conservées le temps de la relation commerciale puis archivées conformément à la loi (10 ans pour les pièces comptables). Les demandes de contact sont conservées au maximum 3 ans.</p><h2>6. Vos droits & Cookies</h2><p>Vous pouvez exercer vos droits d’accès, rectification, effacement, limitation, opposition et portabilité en écrivant à allaucreative@gmail.com, ou saisir la CNIL (www.cnil.fr). Ce site utilise uniquement des cookies techniques nécessaires et, selon votre choix, des statistiques de fréquentation.</p>"
    ]
  }
};
