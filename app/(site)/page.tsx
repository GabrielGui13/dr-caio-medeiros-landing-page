import type { Metadata } from "next";

import { seoContent } from "@/content/seo";
import { About } from "./_sections/about";
import { Army } from "./_sections/army";
import { ContactBand } from "./_sections/contact-band";
import { Finder } from "./_sections/finder";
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
      <Finder />
      <Services />
      <Army />
      <Steps />
      <About />
      <ContactBand />
    </>
  );
}
