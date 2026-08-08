import Link from "next/link";
import { CheckCircle2, MapPin, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { BreadcrumbSchema } from "@/components/SeoSchemas";

type Area = {
  slug: string;
  city: string;
  county: string;
  intro: string;
  nearby: string[];
};

const services = [
  ["Heating", "/heating", "Furnace, boiler, heat pump and thermostat service for residential heating."],
  ["Cooling", "/cooling", "AC repair, installation, replacement, maintenance and ductless cooling."],
  ["Indoor Air Quality", "/indoor-air-quality", "Air purification, humidity control, filtration and thermostat upgrades."]
];

const reasons = [
  "Residential HVAC focus",
  "Professional workmanship",
  "Honest recommendations",
  "Clear communication",
  "Respect for your home",
  "Quality products"
];

function slugify(s:string){ return s.toLowerCase().replaceAll(" ","-"); }

export default function AreaPage({ area }: { area: Area }) {
  return (
    <>
      <BreadcrumbSchema items={[{name:"Home",path:"/"},{name:"Service Areas",path:"/service-areas"},{name:area.city,path:`/service-areas/${area.slug}`}]} /><Navbar />
      <main>
        <section className="grid-pattern bg-navy pb-16 pt-36 text-white">
          <div className="shell">
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <Link href="/">Home</Link><ChevronRight className="size-4"/>
              <Link href="/service-areas">Service Areas</Link><ChevronRight className="size-4"/>
              <span>{area.city}</span>
            </div>
            <div className="mt-8 flex items-center gap-2 text-orange">
              <MapPin className="size-5"/>
              <span className="text-sm font-bold uppercase tracking-[.18em]">{area.city}, Illinois</span>
            </div>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
              Residential Heating & Cooling in {area.city}, IL
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{area.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-service" className="rounded-full bg-orange px-6 py-3 font-bold">Request Service</Link>
              <Link href="/contact" className="rounded-full border border-white/25 px-6 py-3 font-bold">Contact Us</Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="shell grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Local Home Comfort</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">HVAC service for {area.city} homeowners</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Illinois weather puts heating and cooling equipment through demanding seasonal changes.
                ColdNest helps homeowners evaluate repairs, replacements, maintenance and comfort upgrades with clear recommendations.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                {area.city} is located in {area.county} County area. Service availability is confirmed when you contact us.
              </p>
            </div>
            <div className="grid gap-4">
              {services.map(([name,href,desc]) => (
                <Link key={name} href={href} className="rounded-3xl border border-slate-200 p-6 transition hover:border-orange">
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{desc}</p>
                  <span className="mt-4 inline-block font-bold text-orange">Explore {name} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="shell">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Why ColdNest</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A straightforward residential service experience</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map(r => (
                <div key={r} className="flex items-center gap-3 rounded-3xl bg-white p-5 shadow-sm">
                  <CheckCircle2 className="size-5 shrink-0 text-orange"/>
                  <span className="font-semibold">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="shell">
            <h2 className="text-3xl font-bold">Popular residential services in {area.city}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                ["Furnace Repair","/heating/furnace-repair"],
                ["Furnace Installation","/heating/furnace-installation"],
                ["AC Repair","/cooling/ac-repair"],
                ["AC Installation","/cooling/ac-installation"],
                ["Heat Pump Installation","/heating/heat-pump-installation"],
                ["Indoor Air Quality","/indoor-air-quality"]
              ].map(([n,h]) => <Link key={n} href={h} className="rounded-3xl border p-6 font-bold hover:border-orange hover:text-orange">{n} →</Link>)}
            </div>
          </div>
        </section>

        <section className="bg-navy py-20 text-white">
          <div className="shell">
            <h2 className="text-3xl font-bold">Nearby communities</h2>
            <p className="mt-3 text-slate-300">Explore ColdNest service information for communities near {area.city}.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {area.nearby.map(city => (
                <Link key={city} href={`/service-areas/${slugify(city)}`} className="rounded-full border border-white/20 px-5 py-3 font-semibold hover:bg-white/10">{city}</Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="shell max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">FAQ</p>
            <h2 className="mt-4 text-3xl font-bold">HVAC service in {area.city}</h2>
            <div className="mt-8 grid gap-4">
              <details className="rounded-3xl border bg-white p-6">
                <summary className="cursor-pointer font-bold">What residential HVAC services are available in {area.city}?</summary>
                <p className="mt-4 leading-7 text-slate-600">ColdNest offers residential heating, cooling and indoor air quality services listed on this website. Contact us to confirm availability for your address and specific system.</p>
              </details>
              <details className="rounded-3xl border bg-white p-6">
                <summary className="cursor-pointer font-bold">Do you provide commercial HVAC or refrigeration in {area.city}?</summary>
                <p className="mt-4 leading-7 text-slate-600">No. ColdNest focuses on residential heating and cooling and does not advertise commercial HVAC, refrigeration or restaurant equipment.</p>
              </details>
              <details className="rounded-3xl border bg-white p-6">
                <summary className="cursor-pointer font-bold">Can I get an installation price online?</summary>
                <p className="mt-4 leading-7 text-slate-600">Phase 4 will include a budgeting estimator. Final installation pricing requires an in-home evaluation because equipment selection and installation conditions vary.</p>
              </details>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
