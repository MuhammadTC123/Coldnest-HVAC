import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import serviceDetails from "@/data/service-details.json";

type Params = Promise<{slug:string}>;

export async function generateStaticParams() {
  return serviceDetails
    .filter((s) => s.category === "cooling")
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.category === "cooling" && s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/cooling/${service.slug}` }
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.category === "cooling" && s.slug === slug);
  if (!service) notFound();
  return <ServiceDetailPage service={service} />;
}
