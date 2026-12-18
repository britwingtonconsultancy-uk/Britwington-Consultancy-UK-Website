import { company } from "@/lib/data/company";

/**
 * Renders a JSON-LD block.
 *
 * `JSON.stringify` output is escaped for `<` so a stray sequence in content can
 * never break out of the script tag.
 */
export function JsonLd({ id, data }: { id: string; data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      id={`ld-${id}`}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORGANIZATION_ID = `${company.siteUrl}/#organization`;
const WEBSITE_ID = `${company.siteUrl}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: company.address.street,
  addressLocality: company.address.locality,
  postalCode: company.address.postalCode,
  addressCountry: company.address.countryCode,
};

const sameAs = Object.values(company.social).filter(Boolean);

/**
 * Site-wide graph: Organization, the LocalBusiness/ProfessionalService view of
 * the same entity, and the WebSite node. Emitted once from the root layout;
 * page-level schema references these by `@id` rather than repeating them.
 */
export function OrganizationJsonLd() {
  return (
    <JsonLd
      id="organization"
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Organization", "ProfessionalService"],
            "@id": ORGANIZATION_ID,
            name: company.legalName,
            alternateName: "Britwington",
            url: company.siteUrl,
            logo: `${company.siteUrl}/brand/britwington-logo.png`,
            image: `${company.siteUrl}/brand/britwington-logo.png`,
            description: company.description,
            email: company.email,
            telephone: company.phoneDisplay,
            address: postalAddress,
            ...(sameAs.length ? { sameAs } : {}),
            identifier: {
              "@type": "PropertyValue",
              name: "UK Company Registration Number",
              value: company.registrationNumber,
            },
            areaServed: company.countriesServed.map((name) => ({
              "@type": "Country",
              name,
            })),
            slogan: "Free, ethical healthcare recruitment across the UK, Ireland and New Zealand",
            knowsAbout: [
              "New Zealand physiotherapist registration",
              "New Zealand radiographer and sonographer registration",
              "New Zealand allied health registration",
              "New Zealand healthcare recruitment",
              "HCPC registration",
              "CORU registration",
              "GMC registration",
              "NMC registration",
              "Healthcare recruitment",
              "Ethical recruitment",
              "Interview preparation",
              "Career guidance",
            ],
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: company.phoneDisplay,
                email: company.email,
                areaServed: ["GB", "IE", "NZ"],
                availableLanguage: ["English"],
              },
            ],
          },
          {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            url: company.siteUrl,
            name: company.legalName,
            description: company.shortDescription,
            publisher: { "@id": ORGANIZATION_ID },
            inLanguage: "en-GB",
          },
        ],
      }}
    />
  );
}

export function FaqJsonLd({
  id,
  items,
}: {
  id: string;
  items: { question: string; answer: string }[];
}) {
  if (!items.length) return null;

  return (
    <JsonLd
      id={id}
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
  serviceType,
  areaServed,
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed: string[];
}) {
  return (
    <JsonLd
      id="service"
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url,
        serviceType,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: areaServed.map((country) => ({ "@type": "Country", name: country })),
        audience: {
          "@type": "Audience",
          audienceType: "Healthcare professionals",
        },
      }}
    />
  );
}

export function ArticleJsonLd({
  headline,
  description,
  url,
  datePublished,
  dateModified,
  section,
}: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  section: string;
}) {
  return (
    <JsonLd
      id="article"
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        description,
        url,
        datePublished,
        dateModified: dateModified ?? datePublished,
        articleSection: section,
        inLanguage: "en-GB",
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
      }}
    />
  );
}
