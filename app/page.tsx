import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Snowflake, Wind, ShieldCheck, Star, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PriceEstimator from "@/components/PriceEstimator";
import CTA from "@/components/CTA";

const serviceCards=[
  {name:"Heating",href:"/heating",icon:Flame,text:"Furnace, boiler, heat pump and thermostat solutions."},
  {name:"Cooling",href:"/cooling",icon:Snowflake,text:"AC repair, replacement, installation and mini split service."},
  {name:"Indoor Air Quality",href:"/indoor-air-quality",icon:Wind,text:"Purification, filtration and humidity control for your home."}
];

const reasons=["Licensed & Insured","Professional Workmanship","Honest Pricing","Reliable Service","Quality Products","Respect For Your Home","Clear Communication","Customer Satisfaction"];

export default function Page(){
 return <>
  <Navbar/>
  <main>
    <section className="grid-pattern relative overflow-hidden bg-navy pb-24 pt-40 text-white lg:pt-44">
      <div className="absolute -left-24 top-24 size-96 rounded-full bg-orange/20 blur-3xl"/>
      <div className="absolute -right-24 bottom-0 size-[28rem] rounded-full bg-blue-500/10 blur-3xl"/>
      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-200">
            <ShieldCheck className="size-4 text-orange"/> Residential HVAC • Chicagoland
          </div>
          <h1 className="text-gradient mt-7 max-w-4xl text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Premium Heating & Cooling for Comfortable Homes
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Professional residential heating, cooling and indoor air quality services with clear communication and quality workmanship.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/request-service" className="orange-glow inline-flex items-center gap-2 rounded-full bg-orange px-7 py-4 font-bold">
              Request Service <ArrowRight className="size-4"/>
            </Link>
            <Link href="/price-estimator" className="glass-dark rounded-full px-7 py-4 font-bold">Get Price Estimate</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-300">
            {["Heating","Cooling","Indoor Air Quality"].map(x=><span key={x} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-orange"/>{x}</span>)}
          </div>
        </div>

        <div className="glass-dark rounded-[2.25rem] p-4">
          <div className="relative min-h-[430px] overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,.35),transparent_20rem),linear-gradient(145deg,#16243f,#0b1221)] p-7">
            <div className="absolute inset-0 grid-pattern opacity-50"/>
            <div className="relative flex h-full min-h-[380px] flex-col justify-between">
              <div className="flex justify-between">
                <span className="glass-dark rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest">ColdNest Comfort</span>
                <span className="rounded-full bg-orange px-4 py-2 text-xs font-bold">Residential Only</span>
              </div>
              <div>
                <div className="glass-dark rounded-3xl p-6">
                  <p className="text-sm text-slate-300">Year-round home comfort</p>
                  <h2 className="mt-2 text-3xl font-bold">Heating. Cooling. Peace of mind.</h2>
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
                    {["Repair","Install","Maintain"].map(x=><div key={x} className="rounded-2xl bg-white/8 p-4">{x}</div>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="relative -mt-8 pb-20">
      <div className="shell grid gap-5 lg:grid-cols-3">
        {serviceCards.map(({name,href,icon:Icon,text})=>(
          <Link href={href} key={name} className="glass-light group rounded-[2rem] p-7 transition duration-300 hover:-translate-y-2">
            <div className="grid size-13 place-items-center rounded-2xl bg-orange/10 text-orange"><Icon className="size-6"/></div>
            <h2 className="mt-5 text-2xl font-bold">{name}</h2>
            <p className="mt-3 leading-7 text-slate-600">{text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold text-orange">Explore services <ArrowRight className="size-4"/></span>
          </Link>
        ))}
      </div>
    </section>

    <section className="py-20">
      <div className="shell grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Why ColdNest</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">The trusted choice for your home’s comfort</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">Clean presentation, honest guidance and residential HVAC work focused on your home.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map(x=><div key={x} className="glass-light flex items-center gap-3 rounded-3xl p-5"><CheckCircle2 className="size-5 shrink-0 text-orange"/><span className="font-bold">{x}</span></div>)}
        </div>
      </div>
    </section>

    <section className="bg-slate-50/70 py-20">
      <div className="shell">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Homeowner Experience</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Beautifully simple from first click to service request</h2>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            ["1","Choose your service","Tell us whether you need heating, cooling, installation or indoor air quality help."],
            ["2","Pick a preferred time","Choose a preferred date and time window. We confirm availability after your request."],
            ["3","Tell us about your home","Provide your contact and address details so we can follow up."]
          ].map(([n,t,d])=><div key={n} className="glass-light rounded-[2rem] p-7"><span className="grid size-10 place-items-center rounded-full bg-orange font-bold text-white">{n}</span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-3 leading-7 text-slate-600">{d}</p></div>)}
        </div>
      </div>
    </section>

    <PriceEstimator/>

    <section className="py-20">
      <div className="shell glass-dark overflow-hidden rounded-[2.5rem] bg-navy p-8 text-white sm:p-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Serving Local Homes</p>
            <h2 className="mt-4 text-4xl font-bold">Naperville and surrounding communities</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Naperville","Aurora","Plainfield","Bolingbrook","Lisle","Downers Grove","Woodridge","Lombard","Wheaton","Glen Ellyn"].map(x=><div key={x} className="glass-dark flex items-center gap-3 rounded-2xl p-4"><MapPin className="size-4 text-orange"/>{x}</div>)}
          </div>
        </div>
      </div>
    </section>
    <CTA/>
  </main>
  <Footer/>
 </>;
}
