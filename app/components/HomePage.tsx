import type { Language } from "../content";
import { contentEn, contentFr } from "../content";
import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { LanguageRedirect } from "./LanguageRedirect";
import { Marquee } from "./Marquee";
import { Nav } from "./Nav";
import { Reveal } from "./Reveal";
import { Work } from "./Work";
import { Writing } from "./Writing";

export function HomePage({ lang }: { lang: Language }) {
  const content = lang === "fr" ? contentFr : contentEn;
  const altHref = lang === "fr" ? "/" : "/fr";
  return (
    <div id="top">
      <LanguageRedirect lang={lang} />
      <Nav lang={lang} anchorBase="" altHref={altHref} />
      <main id="content" tabIndex={-1}>
        <Hero lang={lang} content={content} altHref={altHref} />
        <Marquee skills={content.skills} />
        <Work lang={lang} content={content.projects} />
        <Experience lang={lang} content={content.experience} nowLabel={content.contact.availabilityLabel} />
        <Writing lang={lang} />
        <About lang={lang} content={content} />
        <Contact lang={lang} content={content} />
      </main>
      <Footer lang={lang} content={content} />
      <Reveal />
    </div>
  );
}
