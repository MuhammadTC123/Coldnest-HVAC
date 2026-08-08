"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, ChevronRight } from "lucide-react";
import { calculateEstimate, type EstimateInput } from "@/lib/estimator";

const defaults: EstimateInput = {
  system: "Furnace",
  homeSize: "1200–1800",
  age: "10–15 years",
  installationType: "Replacement",
  efficiency: "Standard",
  ductwork: "Existing ductwork is usable",
  thermostat: "Keep existing thermostat",
  iaq: "None"
};

const options = {
  system: ["Furnace","AC","Heat Pump","Mini Split"],
  homeSize: ["Under 1200 sq ft","1200–1800","1800–2500","2500+"],
  age: ["Under 5 years","5–10 years","10–15 years","15+ years"],
  installationType: ["Replacement","New Installation"],
  efficiency: ["Standard","High Efficiency","Premium Efficiency"],
  ductwork: ["Existing ductwork is usable","Ductwork needs modification","No ductwork"],
  thermostat: ["Keep existing thermostat","Standard thermostat","Smart thermostat"],
  iaq: ["None","Air purifier","Humidifier","Dehumidifier","Multiple add-ons"]
} as const;

const labels: Record<keyof EstimateInput,string> = {
  system:"System",
  homeSize:"Home Size",
  age:"Current System Age",
  installationType:"Installation Type",
  efficiency:"Efficiency Level",
  ductwork:"Ductwork",
  thermostat:"Thermostat",
  iaq:"Indoor Air Quality Add-ons"
};

export default function PriceEstimator() {
  const [values, setValues] = useState<EstimateInput>(defaults);
  const estimate = useMemo(() => calculateEstimate(values), [values]);

  const money = (n:number) => new Intl.NumberFormat("en-US", {
    style:"currency", currency:"USD", maximumFractionDigits:0
  }).format(n);

  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[.18em] text-orange">
            <Calculator className="size-4" /> HVAC Price Estimator
          </span>
          <h2 className="mt-4 text-3xl font-bold text-navy sm:text-5xl">
            Get a budgeting range for your project
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Choose the options that best describe your home and project.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {(Object.keys(options) as (keyof EstimateInput)[]).map((key) => (
                <label key={key} className="grid gap-2 text-sm font-bold text-navy">
                  {labels[key]}
                  <select
                    value={values[key]}
                    onChange={(e) => setValues(v => ({...v, [key]: e.target.value as never}))}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-orange"
                  >
                    {options[key].map(option => <option key={option}>{option}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </div>

          <aside className="rounded-4xl bg-navy p-7 text-white shadow-xl sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Estimated Cost</p>
            <p className="mt-4 text-4xl font-bold sm:text-5xl">
              {money(estimate.low)} – {money(estimate.high)}
            </p>
            <p className="mt-6 leading-7 text-slate-300">
              This estimate is provided for budgeting purposes only. Final pricing requires an in-home evaluation.
            </p>
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
              Estimates vary with equipment, installation conditions, permits, electrical work, duct changes and other project-specific factors.
            </div>
            <Link
              href={`/request-service?system=${encodeURIComponent(values.system)}&estimateLow=${estimate.low}&estimateHigh=${estimate.high}`}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 font-bold"
            >
              Request Free Quote <ChevronRight className="size-4"/>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
