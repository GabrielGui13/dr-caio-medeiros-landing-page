import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";

import { site } from "@/config/site";
import { seoContent } from "@/content/seo";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: seoContent.titleDefault,
    template: seoContent.titleTemplate,
  },
  description: seoContent.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: seoContent.siteName,
    title: seoContent.titleDefault,
    description: seoContent.description,
    url: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${publicSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
