import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { TOOLS } from "@/lib/tools";
import { Calculator } from "./calculator";

type Props = { params: Promise<{ type: string }> };

export const dynamicParams = false; // unknown calculators are a normal 404
export const generateStaticParams = () => Object.keys(TOOLS).map((type) => ({ type }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${TOOLS[(await params).type]} estimate calculator` };
}

export default async function CalculatorPage({ params }: Props) {
  const { type } = await params;
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>{TOOLS[type]} estimate calculator</h1>
        <p className="muted">Enter details to get a starting estimate.</p>
        <Calculator />
      </main>
    </>
  );
}
