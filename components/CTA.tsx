import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/data/site";
export default function CTA(){
 return <section className="py-16 lg:py-20">
   <div className="shell">
     <div className="relative overflow-hidden rounded-[2.5rem] bg-orange p-8 text-white shadow-2xl shadow-orange/20 sm:p-12">
       <div className="absolute -right-16 -top-20 size-72 rounded-full bg-white/15 blur-2xl"/>
       <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
         <div><p className="text-sm font-bold uppercase tracking-widest text-white/80">Your comfort, our priority</p><h2 className="mt-3 text-3xl font-bold sm:text-5xl">Ready to make your home more comfortable?</h2></div>
         <div className="flex flex-wrap gap-3">
           <Link href="/request-service" className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-bold">Request Service <ArrowRight className="size-4"/></Link>
           <a href={site.phoneHref} className="glass-dark inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold"><Phone className="size-4"/>{site.phone}</a>
         </div>
       </div>
     </div>
   </div>
 </section>
}
