import type { Metadata } from "next";

import { SectionGrid } from "@/components/sections";
import { routes } from "@/config/navigation";
import { privacyContent as c, type PrivacyBlock } from "@/content/privacy";
import { seoContent } from "@/content/seo";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
  alternates: { canonical: routes.privacy },
  openGraph: {
    title: `${c.seo.title} · ${seoContent.siteName}`,
    description: c.seo.description,
    url: routes.privacy,
  },
};

function Block({ block }: { block: PrivacyBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  return (
    <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-secondary">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/* Política de Privacidade: texto em content/privacy.ts (modelo provisório, revisar antes de publicar) */
export default function PrivacidadePage() {
  return (
    <>
      <section
        aria-labelledby="privacidade-titulo"
        className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 pb-8 pt-8 md:px-8 lg:gap-5 lg:px-24 lg:pb-16 lg:pt-24"
      >
        <h1 id="privacidade-titulo" className="text-display-mobile text-primary lg:text-display">
          {c.title}
        </h1>
        <p className="max-w-[792px] text-body-md text-on-surface-variant lg:text-body-lg">{c.intro}</p>
        <p className="text-body-sm text-on-surface-variant">{c.updatedAt}</p>
      </section>

      {c.sections.map((section, i) => (
        <SectionGrid
          key={section.id}
          id={section.id}
          title={section.title}
          tone={i % 2 === 0 ? "lowest" : "default"}
        >
          <div className="flex flex-col gap-4 text-body-md text-on-surface">
            {section.body.map((block, j) => (
              <Block key={j} block={block} />
            ))}
          </div>
        </SectionGrid>
      ))}
    </>
  );
}
