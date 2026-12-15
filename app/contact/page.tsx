import type { Metadata } from "next";
import { ContactPage } from "@/components/Site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a Dazzlit growth proposal or book a strategy conversation with a global hub team.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return <ContactPage />;
}
