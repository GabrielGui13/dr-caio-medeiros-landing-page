import type { Metadata } from "next";

import { seoContent } from "@/content/seo";
import { About } from "./_sections/about";
import { ContactBand } from "./_sections/contact-band";
import { Credentials } from "./_sections/credentials";
import { Hero } from "./_sections/hero";
import { Services } from "./_sections/services";
import { Steps } from "./_sections/steps";

export const metadata: Metadata = {
  title: seoContent.home.title,
  description: seoContent.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${seoContent.home.title} · ${seoContent.siteName}`,
    description: seoContent.home.description,
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Credentials />
      <Services />
      <Steps />
      <About />
      <ContactBand />
    </>
  );
}
