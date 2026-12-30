import { features } from "@/config/features";
import { site } from "@/config/site";

/* Dados estruturados (schema.org/Physician) do médico. Server Component. */
export function PhysicianJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": site.schema.type,
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: `+${site.whatsappNumber}`,
    email: site.email,
    medicalSpecialty: site.schema.medicalSpecialty,
    priceRange: site.schema.priceRange,
    areaServed: site.serviceArea.cities.map((name) => ({
      "@type": "City",
      name,
    })),
    availableService: [
      { "@type": "MedicalProcedure", name: "Consulta médica em casa" },
      { "@type": "MedicalProcedure", name: "Consulta médica por vídeo" },
    ],
    ...(site.schema.sameAs.length > 0 ? { sameAs: site.schema.sameAs } : {}),
    // Endereço só aparece quando o consultório está ligado
    ...(features.clinic ? {
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        postalCode: site.address.zip,
      },
    } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
