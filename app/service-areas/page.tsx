import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import areas from "@/data/service-areas.json";

export const metadata:Metadata = {
  title:"Service Areas",
  description:"ColdNest residential heating and cooling service areas across Chicago's western suburbs."
};

export default function Page(){
  return <>
    <Navbar/>
    <main>
      <PageHero eyebrow="Service Areas" title="Residential HVAC Across the Western Suburbs" description="Explore ColdNest Heating & Cooling service information for Naperville and surrounding Illinois communities."/>
      <section className="py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Local Residential Service</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Choose your community</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Each area page includes residential heating, cooling, indoor air quality and related service information.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map(area => (
              <Link key={area.slug} href={`/service-areas/${area.slug}`} className="group rounded-3xl border border-slate-200 p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange">
                <MapPin className="size-6 text-orange"/>
                <h3 className="mt-4 text-xl font-bold">{area.city}, IL</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Residential heating, cooling and indoor air quality.</p>
                <span className="mt-5 inline-block font-bold text-orange">View service area →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA/>
    </main>
    <Footer/>
  </>;
}
