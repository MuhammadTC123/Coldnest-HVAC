"use client";
import { useMemo,useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, Sparkles } from "lucide-react";
import { calculateEstimate,type EstimateInput } from "@/lib/estimator";

const defaults:EstimateInput={
 system:"Furnace",homeSize:"1200–1800",age:"10–15 years",installationType:"Replacement",
 efficiency:"Standard",ductwork:"Existing ductwork is usable",thermostat:"Keep existing thermostat",iaq:"None"
};
const options={
 system:["Furnace","AC","Heat Pump","Mini Split"],
 homeSize:["Under 1200 sq ft","1200–1800","1800–2500","2500+"],
 age:["Under 5 years","5–10 years","10–15 years","15+ years"],
 installationType:["Replacement","New Installation"],
 efficiency:["Standard","High Efficiency","Premium Efficiency"],
 ductwork:["Existing ductwork is usable","Ductwork needs modification","No ductwork"],
 thermostat:["Keep existing thermostat","Standard thermostat","Smart thermostat"],
 iaq:["None","Air purifier","Humidifier","Dehumidifier","Multiple add-ons"]
} as const;
const labels={system:"System",homeSize:"Home Size",age:"Current System Age",installationType:"Installation Type",efficiency:"Efficiency Level",ductwork:"Ductwork",thermostat:"Thermostat",iaq:"Indoor Air Quality Add-ons"};

export default function PriceEstimator(){
 const [v,setV]=useState<EstimateInput>(defaults);
 const est=useMemo(()=>calculateEstimate(v),[v]);
 const money=(n:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
 return <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
   <div className="absolute -left-24 top-10 size-80 rounded-full bg-orange/15 blur-3xl"/>
   <div className="shell relative">
     <div className="mx-auto max-w-3xl text-center">
       <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold"><Calculator className="size-4 text-orange"/> HVAC PRICE ESTIMATOR</span>
       <h2 className="mt-5 text-4xl font-bold sm:text-5xl">See a realistic budgeting range in seconds</h2>
       <p className="mt-4 text-lg leading-8 text-slate-300">Adjust the options to match your project. The estimate updates instantly.</p>
     </div>
     <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
       <div className="glass-dark rounded-[2.25rem] p-6 sm:p-8">
         <div className="grid gap-5 sm:grid-cols-2">
           {(Object.keys(options) as (keyof EstimateInput)[]).map(key=><label key={key} className="grid gap-2 text-sm font-bold">
             {labels[key]}
             <select value={v[key]} onChange={e=>setV(prev=>({...prev,[key]:e.target.value as never}))} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none backdrop-blur [color-scheme:dark] focus:border-orange">
               {options[key].map(x=><option key={x} className="bg-navy">{x}</option>)}
             </select>
           </label>)}
         </div>
       </div>
       <aside className="glass-dark rounded-[2.25rem] p-7">
         <div className="flex items-center gap-2 text-orange"><Sparkles className="size-5"/><span className="text-sm font-bold uppercase tracking-widest">Estimated Cost</span></div>
         <p className="mt-5 text-4xl font-bold leading-tight">{money(est.low)} – {money(est.high)}</p>
         <p className="mt-5 leading-7 text-slate-300">This estimate is provided for budgeting purposes only. Final pricing requires an in-home evaluation.</p>
         <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-slate-300">
           The range changes based on system type, home size, installation complexity, efficiency, ductwork, thermostat and air-quality add-ons.
         </div>
         <Link href={`/request-service?system=${encodeURIComponent(v.system)}&estimateLow=${est.low}&estimateHigh=${est.high}`} className="orange-glow mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 font-bold">
           Request Free Quote <ArrowRight className="size-4"/>
         </Link>
       </aside>
     </div>
   </div>
 </section>
}
