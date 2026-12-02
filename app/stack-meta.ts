import { Braces, Database, FlaskConical, Layers, type LucideIcon } from "lucide-react";
import {
  siDocker,
  siFramer,
  siGit,
  siGrafana,
  siJavascript,
  siJsonwebtokens,
  siJunit5,
  siKeycloak,
  siLinux,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPrometheus,
  siReact,
  siSpringboot,
  siTailwindcss,
  siTanstack,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import type { Language } from "./content";

/** v2 only: an icon and a one-word role for each tool, shown as extension tiles under "Tools I use". */
type ToolMeta = { icon: SimpleIcon | LucideIcon; role: Record<Language, string> };

const role = (en: string, fr: string) => ({ en, fr });

export const toolMeta: Record<string, ToolMeta> = {
  Java: { icon: siOpenjdk, role: role("Language", "Langage") },
  "Spring Boot": { icon: siSpringboot, role: role("Framework", "Framework") },
  "REST APIs": { icon: Braces, role: role("API design", "Conception d’API") },
  Keycloak: { icon: siKeycloak, role: role("Identity & access", "Identité et accès") },
  JWT: { icon: siJsonwebtokens, role: role("Auth tokens", "Jetons d’accès") },
  J2EE: { icon: Layers, role: role("Legacy platform", "Plateforme historique") },
  "JUnit 5": { icon: siJunit5, role: role("Testing", "Tests") },
  Mockito: { icon: FlaskConical, role: role("Mocking", "Mocks de test") },
  React: { icon: siReact, role: role("UI library", "Bibliothèque UI") },
  TypeScript: { icon: siTypescript, role: role("Language", "Langage") },
  JavaScript: { icon: siJavascript, role: role("Language", "Langage") },
  "TanStack Query": { icon: siTanstack, role: role("Data fetching", "Données serveur") },
  "Next.js": { icon: siNextdotjs, role: role("Framework", "Framework") },
  "Tailwind CSS": { icon: siTailwindcss, role: role("Styling", "Styles") },
  "Framer Motion": { icon: siFramer, role: role("Animation", "Animation") },
  "Oracle SQL": { icon: Database, role: role("Database", "Base de données") },
  PostgreSQL: { icon: siPostgresql, role: role("Database", "Base de données") },
  Docker: { icon: siDocker, role: role("Containers", "Conteneurs") },
  Git: { icon: siGit, role: role("Version control", "Gestion de versions") },
  Linux: { icon: siLinux, role: role("Operating system", "Système") },
  Prometheus: { icon: siPrometheus, role: role("Metrics", "Métriques") },
  Grafana: { icon: siGrafana, role: role("Dashboards", "Tableaux de bord") },
};

export function isSimpleIcon(icon: SimpleIcon | LucideIcon): icon is SimpleIcon {
  return typeof icon === "object" && icon !== null && "path" in icon;
}
