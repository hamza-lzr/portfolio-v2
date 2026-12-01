import { NotFoundView } from "../components/NotFoundView";

// notFound() inside /[lang] (e.g. an unknown case-study slug) renders inside the language root layout.
export default function NotFound() {
  return <NotFoundView />;
}
