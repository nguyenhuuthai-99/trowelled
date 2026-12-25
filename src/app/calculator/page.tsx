import type { Metadata } from "next";
import { CostCalculator } from "@/components/CostCalculator";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Tiling Cost Calculator",
  description:
    "Estimate the cost of your bathroom, kitchen, floor, wall or outdoor tiling project in seconds. Every tile fully trowelled, never spot fixed.",
  alternates: { canonical: "/calculator" },
  openGraph: { url: "/calculator", title: "Tiling Cost Calculator" },
};

export default function CalculatorPage() {
  return (
    <main id="main">
      <CostCalculator />
      <Contact />
    </main>
  );
}
