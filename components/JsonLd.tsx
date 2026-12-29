import { LINKS, LINKS_OUT, ME, WORK } from "@/data/portfolio";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const person = `${SITE_URL}/#person`;
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage", "@id": `${SITE_URL}/#page`, url: `${SITE_URL}/`, name: SITE_TITLE, description: SITE_DESCRIPTION, inLanguage: "en",
      mainEntity: { "@id": person },
    },
    {
      "@type": "Person", "@id": person, name: SITE_NAME, jobTitle: "Full Stack Developer", url: SITE_URL, email: `mailto:${ME.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Patna", addressRegion: "Bihar", addressCountry: "IN" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Birla Institute of Technology, Mesra" },
      knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "GSAP", "Web development"],
      sameAs: [...LINKS.map((l) => l.href).filter((h) => h.startsWith("http")), LINKS_OUT.caseStudies],
    },
    {
      "@type": "ItemList", name: "Selected work",
      itemListElement: WORK.map((w, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: w.name, description: w.line, image: `${SITE_URL}${w.image}`, ...(w.link && { url: w.link }) } })),
    },
  ],
};

/** Structured data for search engines. */
export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
