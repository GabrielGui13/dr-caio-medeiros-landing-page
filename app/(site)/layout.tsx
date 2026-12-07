import { SiteShell } from "@/components/layout/site-shell";
import { PhysicianJsonLd } from "@/components/seo/physician-jsonld";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PhysicianJsonLd />
      <SiteShell>{children}</SiteShell>
    </>
  );
}
