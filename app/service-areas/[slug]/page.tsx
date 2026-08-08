import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaPage from "@/components/AreaPage";
import areas from "@/data/service-areas.json";

type Params = Promise<{slug:string}>;

export async function generateStaticParams() {
  return areas.map(area => ({ slug: area.slug }));
}

export async function generateMetadata({params}:{params:Params}):Promise<Metadata> {
  const {slug} = await params;
  const area = areas.find(a => a.slug === slug);
  if (!area) return {};
  return {
    title: `Residential HVAC in ${area.city}, IL`,
    description: `Residential heating, cooling and indoor air quality services for homeowners in ${area.city}, Illinois.`,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: {
      title: `ColdNest Heating & Cooling | ${area.city}, IL`,
      description: `Residential HVAC service information for ${area.city}, Illinois.`,
      type: "website"
    }
  };
}

export default async function Page({params}:{params:Params}) {
  const {slug} = await params;
  const area = areas.find(a => a.slug === slug);
  if (!area) notFound();
  return <AreaPage area={area}/>;
}
