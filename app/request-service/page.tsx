import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import RequestServiceWizard from "@/components/RequestServiceWizard";

export const metadata:Metadata = {
  title:"Request Service",
  description:"Request residential heating, cooling or indoor air quality service from ColdNest Heating & Cooling."
};

export default function Page() {
  return (
    <>
      <Navbar/>
      <main>
        <PageHero eyebrow="Request Service" title="Request Residential HVAC Service" description="Tell us what you need, choose a preferred schedule and provide your contact information."/>
        <section className="bg-slate-50 py-20">
          <div className="shell">
            <Suspense fallback={<div className="text-center">Loading form…</div>}>
              <RequestServiceWizard/>
            </Suspense>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  );
}
