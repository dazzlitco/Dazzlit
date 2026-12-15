import type { Metadata } from "next";
import { AboutPage } from "@/components/Site";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Dazzlit: global growth made local across five hubs and 32 markets.",
  alternates: { canonical: "/about/" },
};

export default function Page() {
  return <AboutPage />;
}
