import type { Metadata } from "next";
import { Footer, Header } from "@/components/Site";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "Dazzlit / Global — Global Digital Marketing Agency",
    template: "%s | Dazzlit / Global",
  },
  description:
    "Dazzlit is a global digital marketing agency helping brands be discovered by people and recommended by AI across search, media, marketplaces and retention.",
  openGraph: {
    title: "Dazzlit / Global",
    description: "Global growth, made local.",
    type: "website",
    images: ["/images/hero-global.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
