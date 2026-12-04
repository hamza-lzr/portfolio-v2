"""Builds Hamza Lazaar's four one-page CVs (FR/EN x Java/consulting) as ATS-friendly PDFs.

ATS choices: one column in reading order, real embedded text (Source Sans 3, OFL), standard
section headings, no images, icons or tables of skills, plain bullets, full URLs as text,
document metadata (title, author, subject, keywords).

Usage: python3 scripts/cv/build.py <font_dir> public/cv

Needs ReportLab (pip install reportlab). Fonts: the TTF folder of the npm package source-sans@3
(npm pack source-sans@3, then extract; the files are in package/TTF).
"""
import os
import sys

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate,
                                Spacer, Table, TableStyle)

FONT_DIR, OUT_DIR = sys.argv[1], sys.argv[2]
for name, file in [("SS", "SourceSans3-Regular.ttf"), ("SS-B", "SourceSans3-Bold.ttf"),
                   ("SS-I", "SourceSans3-It.ttf"), ("SS-SB", "SourceSans3-Semibold.ttf")]:
    pdfmetrics.registerFont(TTFont(name, os.path.join(FONT_DIR, file)))
pdfmetrics.registerFontFamily("SS", normal="SS", bold="SS-B", italic="SS-I", boldItalic="SS-B")

NAVY = HexColor("#14405e")
RULE = HexColor("#9fb6c6")
INK = HexColor("#1f2328")
GREY = HexColor("#5b6168")

S = {
    "name": ParagraphStyle("name", fontName="SS-B", fontSize=25, leading=28, textColor=NAVY),
    "title": ParagraphStyle("title", fontName="SS-B", fontSize=12.5, leading=16, textColor=INK, spaceBefore=4),
    "sub": ParagraphStyle("sub", fontName="SS", fontSize=10.5, leading=14, textColor=GREY),
    "contact": ParagraphStyle("contact", fontName="SS", fontSize=9.5, leading=13.5, textColor=INK),
    "h": ParagraphStyle("h", fontName="SS-B", fontSize=12.5, leading=15, textColor=NAVY),
    "body": ParagraphStyle("body", fontName="SS", fontSize=9.8, leading=13.2, textColor=INK),
    "role": ParagraphStyle("role", fontName="SS-B", fontSize=10, leading=13.5, textColor=INK),
    "date": ParagraphStyle("date", fontName="SS-B", fontSize=10, leading=13.5, textColor=INK, alignment=TA_RIGHT),
    "org": ParagraphStyle("org", fontName="SS-I", fontSize=9.8, leading=13, textColor=GREY),
    "place": ParagraphStyle("place", fontName="SS-I", fontSize=9.8, leading=13, textColor=GREY, alignment=TA_RIGHT),
    "bullet": ParagraphStyle("bullet", fontName="SS", fontSize=9.8, leading=13, textColor=INK,
                             leftIndent=11, bulletIndent=2, spaceBefore=0.8, bulletFontName="SS"),
    "skill": ParagraphStyle("skill", fontName="SS", fontSize=9.8, leading=13.4, textColor=INK),
}

LINK = '<a href="{url}" color="#14405e">{text}</a>'
NB = " "  # French spacing before ":" and "%"


def contact_lines(c):
    sep = f' <font color="#9fb6c6">|</font> '
    line1 = sep.join([c["city"], LINK.format(url="tel:+212674145890", text="+212 674 145 890"),
                      LINK.format(url="mailto:lazaarhamza@gmail.com", text="lazaarhamza@gmail.com")])
    line2 = sep.join([LINK.format(url="https://www.linkedin.com/in/hamza-lazaar1", text="linkedin.com/in/hamza-lazaar1"),
                      LINK.format(url="https://github.com/hamza-lzr", text="github.com/hamza-lzr"),
                      LINK.format(url=c["site"], text=c["site_label"])])
    return [Paragraph(line1, S["contact"]), Paragraph(line2, S["contact"])]


def section(title):
    return [Spacer(1, 7), Paragraph(title, S["h"]),
            HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=2, spaceAfter=4)]


def two_col(left, right, ls, rs):
    t = Table([[Paragraph(left, ls), Paragraph(right, rs)]], colWidths=["70%", "30%"])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"), ("FONT", (0, 0), (-1, -1), "SS", 9.8)]))
    return t


def entry(e):
    parts = [two_col(e["role"], e["dates"], S["role"], S["date"]),
             two_col(e["org"], e["place"], S["org"], S["place"]), Spacer(1, 1.5)]
    parts += [Paragraph(b, S["bullet"], bulletText="•") for b in e.get("bullets", [])]
    return KeepTogether(parts + [Spacer(1, 4.5)])


def build(cv):
    path = os.path.join(OUT_DIR, cv["file"])
    doc = SimpleDocTemplate(path, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
                            topMargin=13 * mm, bottomMargin=11 * mm, title=cv["meta_title"],
                            author="Hamza Lazaar", subject=cv["meta_subject"], keywords=cv["keywords"],
                            creator="Hamza Lazaar", lang=cv["lang"], initialFontName="SS", initialFontSize=9.8)
    L = cv["labels"]
    story = [Paragraph("Hamza LAZAAR", S["name"]), Paragraph(cv["title"], S["title"]),
             Paragraph(cv["subtitle"], S["sub"]), Spacer(1, 5)]
    story += contact_lines(cv["contact"])
    story += [Spacer(1, 6), HRFlowable(width="100%", thickness=1.6, color=NAVY, spaceAfter=2)]

    story += section(L["profile"]) + [Paragraph(cv["profile"], S["body"])]
    story += section(L["experience"]) + [entry(e) for e in cv["experience"]]
    story += section(L["education"]) + [entry(cv["education"])]
    story += section(L["skills"]) + [Paragraph(f"<b>{k}{L['colon']}</b> {v}", S["skill"]) for k, v in cv["skills"]]
    story += section(L["languages"]) + [Paragraph(cv["languages"], S["body"])]
    doc.build(story)
    return path


# ----------------------------------------------------------------------------- shared content
FR_LABELS = dict(profile="Profil", experience="Expérience professionnelle", education="Formation",
                 skills="Compétences", languages="Langues", colon=f"{NB}:")
EN_LABELS = dict(profile="Summary", experience="Professional Experience", education="Education",
                 skills="Skills", languages="Languages", colon=":")
FR_CONTACT = dict(city="Casablanca, Maroc", site="https://hamza-lazaar.vercel.app/fr", site_label="hamza-lazaar.vercel.app")
EN_CONTACT = dict(city="Casablanca, Morocco", site="https://hamza-lazaar.vercel.app", site_label="hamza-lazaar.vercel.app")

FR_EDU = dict(role=f"Diplôme d’Ingénieur d’État en Génie Informatique – mention Bien", dates="Juillet 2026",
              org="École Nationale des Sciences Appliquées d’Agadir (ENSA Agadir)", place="Agadir")
EN_EDU = dict(role="State Engineering Degree in Computer Engineering, with honors", dates="July 2026",
              org="National School of Applied Sciences of Agadir (ENSA Agadir)", place="Agadir, Morocco")

FR_LANG = f"Arabe{NB}: langue maternelle <font color='#9fb6c6'>|</font> Français{NB}: C2 (TCF) <font color='#9fb6c6'>|</font> Anglais{NB}: avancé"
EN_LANG = "Arabic: native <font color='#9fb6c6'>|</font> French: C2 (TCF) <font color='#9fb6c6'>|</font> English: advanced"

PERENITY_FR = dict(role="Consultant technico-fonctionnel", dates="Octobre 2026 – présent",
                   org="Perenity Software", place="Casablanca")
PERENITY_EN = dict(role="Techno-Functional Consultant", dates="Oct 2026 – Present",
                   org="Perenity Software", place="Casablanca, Morocco")
VOID_FR = dict(role="Développeur full-stack – Stage de fin d’études", dates="Février 2026 – juillet 2026",
               org="VOID Agency (client : Barid Al-Maghrib)", place="Casablanca")
VOID_EN = dict(role="Full-Stack Developer – Final-Year Internship", dates="Feb 2026 – Jul 2026",
               org="VOID Agency (client: Barid Al-Maghrib, Moroccan postal service)", place="Casablanca, Morocco")
RAM_FR = dict(role="Développeur full-stack – Stage d’application", dates="Juillet 2025 – août 2025",
              org="Royal Air Maroc", place="Casablanca")
RAM_EN = dict(role="Full-Stack Developer – Internship", dates="Jul 2025 – Aug 2025",
              org="Royal Air Maroc", place="Casablanca, Morocco")
RALY_FR = dict(role="Développeur full-stack – Projet de fin d’année", dates="Février 2025 – mai 2025",
               org="Ralydev Technology", place="Agadir")
RALY_EN = dict(role="Full-Stack Developer – End-of-Year Project", dates="Feb 2025 – May 2025",
               org="Ralydev Technology", place="Agadir, Morocco")

# ----------------------------------------------------------------------------- the four CVs
CVS = [
    dict(
        file="Hamza_LAZAAR_CV_Java_FullStack.pdf", lang="fr-FR", labels=FR_LABELS, contact=FR_CONTACT,
        meta_title="Hamza Lazaar – CV – Ingénieur logiciel Java, Spring Boot, React",
        meta_subject="Curriculum vitae – Ingénieur logiciel Java full-stack",
        keywords="Java, Spring Boot, React, TypeScript, Oracle, SQL, PL/SQL, PostgreSQL, API REST, Keycloak, JUnit, Casablanca",
        title="Ingénieur logiciel", subtitle="Java, Spring Boot et React",
        profile=("Ingénieur d’État en génie informatique (mention Bien), spécialisé dans le développement "
                 "d’applications Java (Spring Boot) et React/TypeScript : migration d’applications existantes, "
                 "API REST, contrôle d’accès et tests automatisés. Actuellement consultant technico-fonctionnel "
                 "sur une suite logicielle pour les marchés financiers, avec une pratique intensive de SQL et "
                 "PL/SQL sous Oracle."),
        experience=[
            dict(PERENITY_FR, bullets=[
                "Intégration de Manar, suite logicielle pour les marchés financiers, chez des clients selon leurs besoins.",
                "Recueil des besoins clients, paramétrage et rapports ; développement SQL et PL/SQL sous Oracle "
                "(procédures stockées, packages, triggers).",
            ]),
            dict(VOID_FR, bullets=[
                "Migration de <b>deux processus RH</b> (heures supplémentaires, indemnités de déplacement) de Java EE "
                "vers Spring Boot 3 et React/TypeScript, en conservant la base Oracle.",
                "Reconstitution des règles de calcul et des plafonds à partir du code existant ; développement des "
                "validations multiniveaux, des droits d’accès, des traitements batch et des exports PDF.",
                f"<b>Plus de 80{NB}% de couverture backend</b> avec JUnit 5 et Mockito ; tests d’intégration, de bout en "
                "bout et de performance ; suivi des métriques avec Prometheus et Grafana.",
            ]),
            dict(RAM_FR, bullets=[
                "Développement d’une application de gestion des badges et des accès aéroportuaires avec "
                "Spring Boot, React/TypeScript et PostgreSQL.",
                "Conception des espaces administrateur et collaborateur, du contrôle d’accès par rôles (RBAC) avec "
                "Keycloak et des accès à durée limitée par filiale.",
            ]),
            dict(RALY_FR, bullets=[
                "Développement en autonomie d’un portail de suivi des demandes clients et d’un back-office "
                "d’administration avec Spring Boot, React/TypeScript et PostgreSQL.",
                "Sécurisation des comptes clients avec JWT et intégration de la gestion de contenu.",
            ]),
        ],
        education=FR_EDU,
        skills=[
            ("Backend", "Java, Spring Boot, Spring Data JPA, Hibernate, API REST"),
            ("Frontend et sécurité", "React, TypeScript, Spring Security, Keycloak, OAuth2/OIDC, JWT"),
            ("Bases de données", "Oracle (SQL, PL/SQL : procédures, packages, triggers), PostgreSQL"),
            ("Tests et qualité", "JUnit 5, Mockito, Vitest, Playwright, k6, SonarQube"),
            ("Outils", "Git, Maven, Docker, Linux, Swagger, Prometheus, Grafana"),
        ],
        languages=FR_LANG,
    ),
    dict(
        file="Hamza_LAZAAR_CV_Conseil_Applications.pdf", lang="fr-FR", labels=FR_LABELS, contact=FR_CONTACT,
        meta_title="Hamza Lazaar – CV – Consultant technico-fonctionnel, Oracle SQL et PL/SQL",
        meta_subject="Curriculum vitae – Consultant technico-fonctionnel, marchés financiers",
        keywords="consultant technico-fonctionnel, intégration, progiciel, marchés financiers, Oracle, SQL, PL/SQL, recueil des besoins, paramétrage, rapports, procédures stockées, triggers, migration de données, Java, Casablanca",
        title="Consultant technico-fonctionnel", subtitle="Oracle SQL et PL/SQL · Marchés financiers",
        profile=("Ingénieur d’État en génie informatique (mention Bien) et consultant technico-fonctionnel chez "
                 "Perenity Software. Intégration de Manar, suite logicielle pour les marchés financiers, selon les "
                 "besoins des clients : recueil des besoins, paramétrage, rapports et développements SQL et PL/SQL sous Oracle. Expérience "
                 "préalable en analyse de règles métier, modernisation de processus et développement Java/React."),
        experience=[
            dict(PERENITY_FR, bullets=[
                "Intégration de Manar, suite logicielle pour les marchés financiers, chez des clients, en fonction de leurs besoins.",
                "Recueil et analyse des besoins clients, puis paramétrage de Manar et développement de rapports.",
                "Développement SQL et PL/SQL sous Oracle : procédures stockées, packages, triggers, migration de données.",
            ]),
            dict(VOID_FR, bullets=[
                "Analyse de <b>deux processus RH</b> (heures supplémentaires, indemnités de déplacement) et "
                "reconstitution des règles de calcul, des plafonds et des circuits de validation à partir du code Java EE.",
                "Transposition de ces règles dans une application Spring Boot et React sur Oracle : droits d’accès, "
                "validation multiniveau, traçabilité et exports.",
                "Vérification des règles par des tests unitaires, d’intégration, de bout en bout et de performance "
                f"(<b>plus de 80{NB}% de couverture backend</b>).",
            ]),
            dict(RAM_FR, bullets=[
                "Conception des parcours de demande et de validation des badges et des accès aéroportuaires, "
                "selon la filiale et la durée d’accès.",
                "Développement des API Spring Boot, des interfaces React/TypeScript et de la gestion des rôles avec "
                "Keycloak, sur PostgreSQL.",
            ]),
            dict(RALY_FR, bullets=[
                "Conception et développement en autonomie d’un portail de suivi des demandes clients et d’un "
                "back-office (comptes, administration, gestion de contenu).",
            ]),
        ],
        education=FR_EDU,
        skills=[
            ("Conseil et analyse", "recueil et analyse des besoins, règles de gestion, rétro-ingénierie, "
                                   "circuits de validation, droits d’accès, traçabilité"),
            ("Bases de données", "Oracle SQL, PL/SQL (procédures stockées, packages, triggers), migration de données, PostgreSQL"),
            ("Domaine", "marchés financiers, intégration et paramétrage de progiciel (Manar), rapports"),
            ("Développement", "Java, Spring Boot, API REST, React, TypeScript, Keycloak, JWT"),
            ("Tests et outils", "JUnit 5, Mockito, tests d’intégration, Git, Docker, Linux"),
        ],
        languages=FR_LANG,
    ),
    dict(
        file="Hamza_LAZAAR_Resume_Java_FullStack.pdf", lang="en-US", labels=EN_LABELS, contact=EN_CONTACT,
        meta_title="Hamza Lazaar – Resume – Software Engineer, Java, Spring Boot, React",
        meta_subject="Resume – Java full-stack software engineer",
        keywords="Java, Spring Boot, React, TypeScript, Oracle, SQL, PL/SQL, PostgreSQL, REST API, Keycloak, JUnit, Casablanca",
        title="Software Engineer", subtitle="Java, Spring Boot and React",
        profile=("State-certified computer engineer (graduated with honors) focused on Java (Spring Boot) and "
                 "React/TypeScript applications: legacy application migration, REST APIs, access control and "
                 "automated testing. Currently a techno-functional consultant on a capital markets software suite, "
                 "working extensively with SQL and PL/SQL on Oracle."),
        experience=[
            dict(PERENITY_EN, bullets=[
                "Integrate Manar, a capital markets software suite, for clients according to their needs.",
                "Gather client requirements, configure the suite and build reports; develop SQL and PL/SQL on Oracle "
                "(stored procedures, packages, triggers).",
            ]),
            dict(VOID_EN, bullets=[
                "Migrated <b>two HR processes</b> (overtime, travel allowances) from Java EE to Spring Boot 3 and "
                "React/TypeScript, keeping the existing Oracle database.",
                "Reconstructed calculation rules and limits from the legacy code; built multi-level approvals, "
                "access rights, batch processing and PDF exports.",
                "Reached <b>over 80% backend test coverage</b> with JUnit 5 and Mockito; wrote integration, "
                "end-to-end and performance tests; monitored metrics with Prometheus and Grafana.",
            ]),
            dict(RAM_EN, bullets=[
                "Built an airport badge and access management application with Spring Boot, React/TypeScript "
                "and PostgreSQL.",
                "Designed the administrator and employee portals, role-based access control (RBAC) with Keycloak, "
                "and time-limited access per subsidiary.",
            ]),
            dict(RALY_EN, bullets=[
                "Independently built a client request-tracking portal and an administration back office with "
                "Spring Boot, React/TypeScript and PostgreSQL.",
                "Secured client accounts with JWT and integrated content management.",
            ]),
        ],
        education=EN_EDU,
        skills=[
            ("Backend", "Java, Spring Boot, Spring Data JPA, Hibernate, REST APIs"),
            ("Frontend and security", "React, TypeScript, Spring Security, Keycloak, OAuth2/OIDC, JWT"),
            ("Databases", "Oracle (SQL, PL/SQL: procedures, packages, triggers), PostgreSQL"),
            ("Testing and quality", "JUnit 5, Mockito, Vitest, Playwright, k6, SonarQube"),
            ("Tools", "Git, Maven, Docker, Linux, Swagger, Prometheus, Grafana"),
        ],
        languages=EN_LANG,
    ),
    dict(
        file="Hamza_LAZAAR_Resume_Techno-Functional_Consultant.pdf", lang="en-US", labels=EN_LABELS, contact=EN_CONTACT,
        meta_title="Hamza Lazaar – Resume – Techno-Functional Consultant, Oracle SQL and PL/SQL",
        meta_subject="Resume – Techno-functional consultant, capital markets software",
        keywords="techno-functional consultant, software integration, capital markets, Oracle, SQL, PL/SQL, requirements gathering, configuration, reporting, stored procedures, triggers, data migration, Java, Casablanca",
        title="Techno-Functional Consultant", subtitle="Oracle SQL and PL/SQL · Capital markets",
        profile=("State-certified computer engineer (graduated with honors) and techno-functional consultant at "
                 "Perenity Software, integrating Manar, a capital markets software suite, to each client’s needs: "
                 "requirements gathering, configuration, reporting and SQL and PL/SQL development on Oracle. Prior experience in "
                 "business-rule analysis, process modernization and Java/React development."),
        experience=[
            dict(PERENITY_EN, bullets=[
                "Integrate Manar, a capital markets software suite, for clients according to their needs.",
                "Gather and analyze client requirements, then configure Manar and build reports.",
                "Develop SQL and PL/SQL on Oracle: stored procedures, packages, triggers and data migration scripts.",
            ]),
            dict(VOID_EN, bullets=[
                "Analyzed <b>two HR processes</b> (overtime, travel allowances) and reconstructed their calculation "
                "rules, limits and approval workflows from the Java EE code.",
                "Implemented these rules in a Spring Boot and React application on Oracle: access rights, "
                "multi-level approvals, traceability and exports.",
                "Verified the rules with unit, integration, end-to-end and performance tests "
                "(<b>over 80% backend coverage</b>).",
            ]),
            dict(RAM_EN, bullets=[
                "Designed the request and approval workflows for airport badges and access, by subsidiary and "
                "access duration.",
                "Developed the Spring Boot APIs, the React/TypeScript interfaces and role management with Keycloak, "
                "on PostgreSQL.",
            ]),
            dict(RALY_EN, bullets=[
                "Independently designed and built a client request-tracking portal and a back office "
                "(accounts, administration, content management).",
            ]),
        ],
        education=EN_EDU,
        skills=[
            ("Consulting and analysis", "requirements gathering and analysis, business rules, reverse engineering, "
                                        "approval workflows, access rights, traceability"),
            ("Databases", "Oracle SQL, PL/SQL (stored procedures, packages, triggers), data migration, PostgreSQL"),
            ("Domain", "capital markets, software package integration and configuration (Manar), reporting"),
            ("Development", "Java, Spring Boot, REST APIs, React, TypeScript, Keycloak, JWT"),
            ("Testing and tools", "JUnit 5, Mockito, integration testing, Git, Docker, Linux"),
        ],
        languages=EN_LANG,
    ),
]

if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for cv in CVS:
        print(build(cv))
