import type { Metadata } from "next";
import Link from "next/link";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CopyText, ResponsiveText, type ResponsiveCopy } from "@/components/ui/responsive-text";
import { PriceTable, SectionGrid, ServiceList, ServiceRow } from "@/components/sections";
import { features } from "@/config/features";
import { bookingWithType, routes } from "@/config/navigation";
import { servicesContent as c } from "@/content/services";
import { seoContent } from "@/content/seo";
import { byClinic } from "@/lib/features";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: routes.services },
  openGraph: {
    title: `${c.seo.title} · ${seoContent.siteName}`,
    description: c.seo.description,
    url: routes.services,
  },
};

/* Formas de atendimento exibidas: o consultório só com a flag ligada */
const forms = [
  { ...c.forms.home, bookingType: "home" as const },
  { ...c.forms.video, bookingType: "video" as const },
  ...(features.clinic ? [{ ...c.forms.clinic, bookingType: "clinic" as const }] : []),
];

const columns = [
  c.pricing.columns.home,
  c.pricing.columns.video,
  ...(features.clinic ? [c.pricing.columns.clinic] : []),
];

const priceRows = c.pricing.rows.map((r) => ({
  label: r.label,
  cells: [r.home, r.video, ...(features.clinic ? [r.clinic] : [])],
}));

/* Respostas ainda a definir (entre colchetes) ficam fora dos dados estruturados */
const faqItems = c.faq.items.filter((i) => !i.answer.startsWith("["));
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((i) => ({
    "@type": "Question",
    name: i.question,
    acceptedAnswer: { "@type": "Answer", text: i.answer },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <section
        aria-labelledby="servicos-titulo"
        className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 pb-8 pt-8 md:px-8 lg:gap-5 lg:px-24 lg:pb-16 lg:pt-24"
      >
        <h1
          id="servicos-titulo"
          className="text-display-mobile text-primary lg:text-display"
        >
          {c.intro.title}
        </h1>
        <p className="text-body-md text-on-surface-variant lg:text-body-lg">
          <ResponsiveText
            {...byClinic<ResponsiveCopy>(c.intro.text.withClinic, c.intro.text.withoutClinic)}
          />
        </p>
      </section>

      <section
        aria-label={c.formsLabel}
        className="mx-auto max-w-[1440px] px-6 pb-12 md:px-8 lg:px-24 lg:pb-24"
      >
        <ServiceList variant="detail">
          {forms.map((f, i) => (
            <ServiceRow
              key={f.id}
              id={f.id}
              variant="detail"
              headingLevel={2}
              reverse={i % 2 === 1}
              image={f.image}
              icon={f.icon}
              title={f.title}
              text={<CopyText>{f.text}</CopyText>}
              features={f.features}
              price={<CopyText>{f.price}</CopyText>}
              note={<CopyText>{f.note}</CopyText>}
              actions={
                <Button asChild className="w-full sm:w-auto">
                  <Link href={bookingWithType(f.bookingType)}>
                    <Icon name={f.icon} />
                    {f.cta}
                  </Link>
                </Button>
              }
            />
          ))}
        </ServiceList>
      </section>

      <SectionGrid
        id="valores"
        tone="lowest"
        title={c.pricing.title}
        intro={c.pricing.text}
      >
        <PriceTable caption={c.pricing.caption} columns={columns} rows={priceRows} />
        <h3 className="mt-12 text-headline-md-mobile text-primary lg:text-headline-md">
          {c.pricing.homeRates.title}
        </h3>
        <PriceTable
          className="mt-4"
          caption={c.pricing.homeRates.caption}
          columns={[c.pricing.columns.home]}
          rows={c.pricing.homeRates.rows.map((r) => ({ label: r.label, cells: [r.price] }))}
        />
      </SectionGrid>

      <SectionGrid
        id="duvidas"
        title={c.faq.title}
        intro={
          <>
            {c.faq.text}{" "}
            <a
              href={whatsappLink()}
              className="font-semibold text-primary underline underline-offset-4"
             target="_blank" rel="noopener noreferrer">
              {c.faq.whatsappLink}
            </a>
          </>
        }
      >
        <Accordion
          defaultValue={c.faq.items[0].id}
          items={c.faq.items.map((i) => ({
            id: i.id,
            title: i.question,
            content: (
              <p className="text-body-md text-on-surface-variant">
                <ResponsiveText
                  desktop={i.answer}
                  mobile={"answerMobile" in i ? i.answerMobile : i.answer}
                />
              </p>
            ),
          }))}
        />
      </SectionGrid>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
