import type { Metadata } from "next";

import { About } from "./_sections/about";
import { ContactBand } from "./_sections/contact-band";
import { Credentials } from "./_sections/credentials";
import { Hero } from "./_sections/hero";
import { Services } from "./_sections/services";
import { Steps } from "./_sections/steps";

export const metadata: Metadata = {
  title: "Início",
  description:
    "Dr. Caio Medeiros, médico militar e clínico geral. Consulta sem pressa, por vídeo ou na sua casa, com atenção especial à saúde da pessoa idosa.",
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
