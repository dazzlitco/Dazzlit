import type { Metadata } from "next";
import { HomePage } from "@/components/Site";

export const metadata: Metadata = {
  title: "Home",
  description: "Dazzlit helps global brands be discovered by people and recommended by AI.",
};

export default function Page() {
  return <HomePage />;
}
