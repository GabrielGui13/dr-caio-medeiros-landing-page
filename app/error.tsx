"use client";

import Link from "next/link";

import { SiteShell } from "@/components/layout/site-shell";
import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { routes } from "@/config/navigation";
import { layoutContent } from "@/content/layout";
import { whatsappLink } from "@/lib/whatsapp";

const c = layoutContent.error;

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <SiteShell>
      <StatusPage title={c.title} text={c.text}>
        <Button onClick={() => retry()}>
          <Icon name="arrow-right" />
          {c.retry}
        </Button>
        <Button asChild variant="secondary">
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
