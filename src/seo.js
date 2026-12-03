// Datos SEO generados en build (rsbuild.config.js → plantilla index.html).
// Se derivan de portfolio.js para que el HTML estático no se desincronice del contenido.
import { CONTACT, getPortfolio } from "./Data/portfolio.js";

export const SITE_URL = "https://portfolio-seven-eta-36.vercel.app/";

const es = getPortfolio("es");
const { profile } = es;

const escape = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const SEO = {
  title: `${profile.name} · Desarrollador web orientado al análisis de datos`,
  description:
    "Portfolio de Hugo López Sanz, desarrollador web en Segovia (España) orientado al análisis de datos. Técnico Superior en DAW con SQL, JavaScript, React, Java y PHP; estudiando en 42 Madrid y el Curso de Especialización en IA y Big Data. Disponible para prácticas y primer empleo.",
  image: new URL("og-image.png", SITE_URL).href,
  imageAlt: `${profile.name}, desarrollador web orientado al análisis de datos`,
};

// Solo lo terminado cuenta como titulación o centro de procedencia.
const completed = es.education.items.filter((item) => item.status === "done");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: profile.name,
      inLanguage: ["es", "en"],
      publisher: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: SEO.title,
      description: SEO.description,
      inLanguage: "es",
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: profile.name,
      jobTitle: "Desarrollador web orientado al análisis de datos",
      description: SEO.description,
      url: SITE_URL,
      image: SEO.image,
      email: `mailto:${CONTACT.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Segovia",
        addressCountry: "ES",
      },
      sameAs: [CONTACT.linkedin, CONTACT.github],
      alumniOf: completed
        .filter((item) => item.subtitle === "Formación Profesional")
        .map((item) => ({ "@type": "EducationalOrganization", name: item.center })),
      hasCredential: completed.map((item) => ({
        "@type": "EducationalOccupationalCredential",
        name: item.title,
        credentialCategory: item.subtitle,
        recognizedBy: { "@type": "Organization", name: item.center },
      })),
      knowsLanguage: [
        { "@type": "Language", name: "Español", alternateName: "es" },
        { "@type": "Language", name: "Inglés (B2)", alternateName: "en" },
      ],
      knowsAbout: es.skills.groups.flatMap((group) =>
        group.items.map((item) => item.name),
      ),
    },
  ],
};

// `<` escapado para que ningún texto pueda cerrar el <script>.
export const jsonLdScript = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

// Contenido estático dentro de #root: lo leen buscadores y previsualizadores sin JS.
// React lo sustituye al montar, y mientras carga queda oculto por html.is-loading.
export const staticContent = `
      <header>
        <h1>${escape(profile.name)}</h1>
        <p>${escape(profile.role)} · ${escape(profile.focus)} · ${escape(profile.location)}</p>
      </header>
      <main>
        <section>
          <h2>${escape(es.about.kicker)}</h2>
          ${es.about.paragraphs.map((p) => `<p>${escape(p)}</p>`).join("\n          ")}
        </section>
        <section>
          <h2>${escape(es.experience.kicker)}</h2>
          <ul>
            ${es.experience.items
              .map(
                (item) =>
                  `<li><strong>${escape(item.role)}</strong> · ${escape(item.company)}, ${escape(item.location)} (${escape(item.period)}): ${item.tasks.map(escape).join(" ")}</li>`,
              )
              .join("\n            ")}
          </ul>
        </section>
        <section>
          <h2>${escape(es.education.kicker)}</h2>
          <ul>
            ${es.education.items
              .map(
                (item) =>
                  `<li><strong>${escape(item.title)}</strong> · ${escape(item.center)} (${escape(item.period)})</li>`,
              )
              .join("\n            ")}
          </ul>
        </section>
        <section>
          <h2>${escape(es.skills.kicker)}</h2>
          <ul>
            ${es.skills.groups
              .map(
                (group) =>
                  `<li>${escape(group.group)}: ${group.items.map((i) => escape(i.name)).join(", ")}</li>`,
              )
              .join("\n            ")}
          </ul>
        </section>
        <section>
          <h2>${escape(es.projects.kicker)}</h2>
          <ul>
            ${es.projects.items
              .map(
                (item) =>
                  `<li><a href="${escape(item.repo)}">${escape(item.title)}</a>: ${escape(item.description)}</li>`,
              )
              .join("\n            ")}
          </ul>
        </section>
        <section>
          <h2>${escape(es.contact.kicker)}</h2>
          <ul>
            <li><a href="mailto:${escape(CONTACT.email)}">${escape(CONTACT.email)}</a></li>
            <li><a href="${escape(CONTACT.linkedin)}">LinkedIn</a></li>
            <li><a href="${escape(CONTACT.github)}">GitHub</a></li>
          </ul>
        </section>
      </main>`;
