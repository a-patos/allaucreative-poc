import React from "react";
import AllauHome from "./components/allau-home/allau-home";
import AllauMoulage from "./components/allau-moulage/allau-moulage";
import AllauGalerie from "./components/allau-galerie/allau-galerie";
import AllauApropos from "./components/allau-apropos/allau-apropos";
import AllauCadrePrenom from "./components/allau-cadre-prenom/allau-cadre-prenom";
import AllauNouveautes from "./components/allau-nouveautes/allau-nouveautes";
import AllauCartes from "./components/allau-cartes/allau-cartes";
import AllauBooking from "./components/allau-booking/allau-booking";
import AllauGiftCard from "./components/allau-gift-card/allau-gift-card";
import AllauBlog from "./components/allau-blog/allau-blog";
import AllauLegal from "./components/allau-legal/allau-legal";

export interface RouteDef {
  path: string;
  title: string;
  description: string;
  render: () => React.ReactNode;
}

export const ROUTES: RouteDef[] = [
  {
    path: "/",
    title: "AllauCreative — Moulage 3D & Corporel à Porcheville (78)",
    description:
      "Atelier de moulage corporel 3D à Porcheville (Yvelines) : empreintes bébés, couples, familles, grossesse, cadres souvenirs et cartes cadeaux par Laureline.",
    render: () => <AllauHome />,
  },
  {
    path: "/moulage-3d",
    title: "Moulages & Tarifs — Moulage 3D | AllauCreative Porcheville (78)",
    description:
      "Découvrez les 15 créations et tarifs de moulage 3D à Porcheville (78) : bébés, cadres souvenirs, couples, familles, grossesse et nuancier inclus.",
    render: () => <AllauMoulage />,
  },
  {
    path: "/galerie",
    title: "Galerie des Réalisations — Moulage 3D | AllauCreative",
    description:
      "Découvrez 26 réalisations authentiques de moulages 3D réalisées à la main par Laureline à Porcheville (78).",
    render: () => <AllauGalerie />,
  },
  {
    path: "/a-propos",
    title: "À propos — Laureline, Artiste Mouleur | AllauCreative (78)",
    description:
      "Rencontrez Laureline, artiste mouleur certifiée Body Cast School à Porcheville (Yvelines).",
    render: () => <AllauApropos />,
  },
  {
    path: "/about-3",
    title: "Cadre Lettre Prénom Personnalisé | AllauCreative Porcheville (78)",
    description:
      "Cadre 30×30 cm personnalisé avec l’initiale et les infos de naissance : 60 € (1 enfant) ou 80 € (jumeaux).",
    render: () => <AllauCadrePrenom />,
  },
  {
    path: "/about-3-1",
    title: "Nouveautés & Cloches en Verre | AllauCreative Porcheville (78)",
    description:
      "Éditions limitées de cloches en verre et globes suspendus pour vos empreintes 3D à l’atelier de Porcheville.",
    render: () => <AllauNouveautes />,
  },
  {
    path: "/cartes-disponibles",
    title: "Cartes Artisanales Faites Main | AllauCreative Porcheville (78)",
    description:
      "Cartes de vœux et de fêtes faites main avec papiers texturés, dorures et finitions uniques à Porcheville.",
    render: () => <AllauCartes />,
  },
  {
    path: "/book-online",
    title: "Réserver une séance de Moulage 3D | AllauCreative Porcheville (78)",
    description:
      "Réservez en ligne votre séance de moulage 3D à Porcheville (Yvelines) parmi 18 prestations.",
    render: () => <AllauBooking />,
  },
  {
    path: "/gift-card",
    title: "Offrir une Carte Cadeau Moulage 3D | AllauCreative (78)",
    description:
      "Personnalisez votre carte cadeau AllauCreative : montant au choix, format PDF sous 24h ou papier cartonné.",
    render: () => <AllauGiftCard />,
  },
  {
    path: "/blog",
    title: "Blog — Moulage 3D & Idées Cadeaux | AllauCreative (78)",
    description:
      "Conseils, coulisses de l’atelier et idées de cadeaux autour du moulage corporel 3D à Porcheville.",
    render: () => <AllauBlog />,
  },
  {
    path: "/cgv",
    title: "Conditions Générales de Vente (CGV) | AllauCreative",
    description:
      "Conditions Générales de Vente de l’atelier AllauCreative — moulage 3D sur mesure à Porcheville (78).",
    render: () => <AllauLegal slug="cgv" />,
  },
  {
    path: "/mentions-legales",
    title: "Mentions Légales | AllauCreative Porcheville (78)",
    description:
      "Mentions légales du site AllauCreative — Laureline, artiste mouleur à Porcheville (Yvelines).",
    render: () => <AllauLegal slug="mentions-legales" />,
  },
  {
    path: "/politique-de-confidentialite",
    title: "Politique de confidentialité | AllauCreative — Porcheville (78)",
    description:
      "Politique de confidentialité et protection des données personnelles (RGPD) d’AllauCreative.",
    render: () => <AllauLegal slug="politique-de-confidentialite" />,
  },
];

export function matchRoute(pathname: string): RouteDef {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/accueil") return ROUTES[0];
  return ROUTES.find((r) => r.path === clean) || ROUTES[0];
}
