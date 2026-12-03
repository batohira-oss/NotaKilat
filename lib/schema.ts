import type { CategoryConfig } from "./types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://notakilat.id";

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NotaKilat",
  url: siteUrl,
  description: "Generator nota digital untuk UMKM Indonesia.",
  inLanguage: "id-ID"
});

export const categorySchema = (c: CategoryConfig) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: `NotaKilat ${c.name}`,
      url: `${siteUrl}/nota-${c.slug}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: c.metaDescription,
      offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" }
    },
    {
      "@type": "FAQPage",
      mainEntity: c.faq.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a }
      }))
    }
  ]
});
