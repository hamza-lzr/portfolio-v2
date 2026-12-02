import type { Language } from "./content";

/**
 * Real screens from the airport badges demo (public/demos/badges, fictitious data).
 * The app's interface is French-only, so one set of images serves both languages.
 * The other two projects have no screens to show: their case studies keep client screens private.
 */
export interface Screen {
  src: string;
  path: string;
  label: Record<Language, string>;
  alt: Record<Language, string>;
}

export const badgesScreens: Screen[] = [
  {
    src: "/images/badges-requests.jpg",
    path: "e-badges / admin / requests",
    label: { en: "Requests", fr: "Demandes" },
    alt: {
      en: "E-badges admin: badge and access requests with approve and reject actions (fictitious data)",
      fr: "Administration E-badges : demandes de badges et d’accès à approuver ou rejeter (données fictives)",
    },
  },
  {
    src: "/images/badges-dashboard.jpg",
    path: "e-badges / admin / dashboard",
    label: { en: "Dashboard", fr: "Tableau de bord" },
    alt: {
      en: "E-badges admin dashboard: employees, badges, expired badges, airports and companies (fictitious data)",
      fr: "Tableau de bord E-badges : collaborateurs, badges, badges expirés, aéroports et entreprises (données fictives)",
    },
  },
  {
    src: "/images/badges-badges.jpg",
    path: "e-badges / admin / badges",
    label: { en: "Badges", fr: "Badges" },
    alt: {
      en: "E-badges badge management: employees by company, with expired badges flagged (fictitious data)",
      fr: "Gestion des badges E-badges : collaborateurs par entreprise, badges expirés signalés (données fictives)",
    },
  },
  {
    src: "/images/badges-accesses.jpg",
    path: "e-badges / admin / accesses",
    label: { en: "Airport access", fr: "Accès aéroportuaires" },
    alt: {
      en: "E-badges airport access: each badge's airport with start and end dates (fictitious data)",
      fr: "Accès aéroportuaires E-badges : aéroport et dates de début et de fin par badge (données fictives)",
    },
  },
];
