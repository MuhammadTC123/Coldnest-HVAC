import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PriceEstimator from "@/components/PriceEstimator";

export const metadata:Metadata = {
  title:"HVAC Price Estimator",
  description:"Estimate a budgeting range for residential furnace, AC, heat pump or mini split installation."
};

export default function Page() {
  return (
    <>
      <Navbar/>
      <main>
        <PageHero
          eyebrow="Price Estimator"
          title="Plan Your Residential HVAC Budget"
          description="Use the ColdNest estimator to get a preliminary installation range before requesting an in-home evaluation."
        />
        <PriceEstimator/>
      </main>
      <Footer/>
    </>
  );
}
