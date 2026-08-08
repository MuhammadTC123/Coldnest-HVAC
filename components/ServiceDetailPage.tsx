import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { BreadcrumbSchema, FAQSchema } from "@/components/SeoSchemas";

type FAQ = { q: string; a: string };
type ServiceDetail = {
  category: string;
  slug: string;
  title: string;
  description: string;
  intro: string;
  bullets: string[];
  faqs: FAQ[];
  related: string[];
};

function categoryLabel(category: string) {
  if (category === "indoor-air-quality") return "Indoor Air Quality";
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function slugify(value: string) {
  return value.toLowerCase().replaceAll(" ", "-");
}

export default function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const cat = categoryLabel(service.category);

  return (
    <>
      <BreadcrumbSchema items={[{name:"Home",path:"/"},{name:cat,path:`/${service.category}`},{name:service.title,path:`/${service.category}/${service.slug}`}]} /><FAQSchema faqs={service.faqs}/><Navbar />
      <main>
        <section className="grid-pattern bg-navy pb-16 pt-36 text-white">
          <div className="shell">
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <Link href="/" className="hover:text-white">Home</Link>
              <ChevronRight className="size-4" />
              <Link href={`/${service.category}`} className="hover:text-white">{cat}</Link>
              <ChevronRight className="size-4" />
              <span>{service.title}</span>
            </div>
            <p className="mt-8 text-sm font-bold uppercase tracking-[.18em] text-orange">{cat}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-service" className="rounded-full bg-orange px-6 py-3 font-bold text-white">Request Service</Link>
              <Link href="/contact" className="rounded-full border border-white/25 px-6 py-3 font-bold text-white">Contact ColdNest</Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="shell grid gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Residential Service</p>
              <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">Professional {service.title.toLowerCase()} for your home</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">{service.intro}</p>
              <p className="mt-5 leading-7 text-slate-600">
                ColdNest focuses on residential HVAC only. We do not advertise commercial HVAC, refrigeration, financing,
                maintenance memberships, emergency service, same-day guarantees, or technician arrival-time promises.
              </p>
            </div>

            <div className="rounded-4xl bg-slate-50 p-7 sm:p-9">
              <h2 className="text-2xl font-bold text-navy">What this service may include</h2>
              <div className="mt-6 grid gap-3">
                {service.bullets.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <CheckCircle2 className="size-5 shrink-0 text-orange" />
                    <span className="font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="shell max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Frequently Asked Questions</p>
            <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">{service.title} FAQ</h2>
            <div className="mt-8 grid gap-4">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group rounded-3xl border border-slate-200 bg-white p-6">
                  <summary className="cursor-pointer list-none font-bold text-navy">{faq.q}</summary>
                  <p className="mt-4 leading-7 text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="shell">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-orange">Related Services</p>
            <h2 className="mt-4 text-3xl font-bold text-navy">Explore related home comfort services</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {service.related.map((name) => (
                <Link
                  key={name}
                  href={`/${service.category}/${slugify(name)}`}
                  className="rounded-3xl border border-slate-200 p-6 font-bold text-navy transition hover:border-orange hover:text-orange"
                >
                  {name} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
