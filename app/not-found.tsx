import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/components/layout/site-shell";
import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { routes } from "@/config/navigation";
import { layoutContent } from "@/content/layout";
import { whatsappLink } from "@/lib/whatsapp";

const c = layoutContent.notFound;

export const metadata: Metadata = { title: c.title };

export default function NotFound() {
  return (
    <SiteShell>
      <StatusPage title={c.title} text={c.text}>
        <Button asChild>
          <Link href={routes.home}>
            <Icon name="home" />
            {c.home}
          </Link>
        </Button>
        <Button asChild variant="whatsapp">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            {c.whatsapp}
          </a>
        </Button>
      </StatusPage>
    </SiteShell>
  );
}
