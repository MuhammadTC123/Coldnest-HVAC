"use client";
import Link from "next/link";
import { Menu, Snowflake, X, Phone } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";

const links=[
  ["Home","/"],["Heating","/heating"],["Cooling","/cooling"],
  ["Indoor Air Quality","/indoor-air-quality"],["About","/about"],
  ["Reviews","/reviews"],["Service Areas","/service-areas"],["Price Estimator","/price-estimator"]
];

export default function Navbar(){
  const [open,setOpen]=useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="shell">
        <div className="glass-light flex items-center justify-between rounded-full px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-navy text-white shadow-lg">
              <Snowflake className="size-5"/>
            </span>
            <span>
              <strong className="block leading-none text-navy">ColdNest</strong>
              <span className="text-[10px] uppercase tracking-[.18em] text-slate-500">Heating & Cooling</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 xl:flex">
            {links.map(([n,h])=><Link key={n} href={h} className="text-sm font-semibold text-slate-700 transition hover:text-orange">{n}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a href={site.phoneHref} className="flex items-center gap-2 text-sm font-bold text-navy">
              <Phone className="size-4 text-orange"/>{site.phone}
            </a>
            <Link href="/request-service" className="orange-glow rounded-full bg-orange px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5">Request Service</Link>
          </div>
          <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
        </div>
        {open&&(
          <nav className="glass-light mt-2 grid gap-1 rounded-3xl p-4 lg:hidden">
            {links.map(([n,h])=><Link onClick={()=>setOpen(false)} key={n} href={h} className="rounded-xl px-4 py-3 font-semibold hover:bg-white/70">{n}</Link>)}
            <Link href="/request-service" className="mt-2 rounded-full bg-orange px-5 py-3 text-center font-bold text-white">Request Service</Link>
          </nav>
        )}
      </div>
    </header>
  )
}
