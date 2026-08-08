import type { Metadata } from "next";
export const metadata:Metadata={title:"Request Received",robots:{index:false,follow:false}};
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export default function Page() {
  return (
    <>
      <Navbar/>
      <main className="bg-slate-50 pb-24 pt-40">
        <div className="shell max-w-3xl text-center">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 className="size-10"/>
          </div>
          <h1 className="mt-7 text-4xl font-bold text-navy sm:text-5xl">Service request received</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Thank you for contacting ColdNest Heating & Cooling. We received your request and will use the contact information you provided to follow up.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Your preferred date and time are requests only and are not confirmed until ColdNest contacts you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-orange px-6 py-3 font-bold text-white">Back Home</Link>
            <a href={site.phoneHref} className="rounded-full border border-slate-300 px-6 py-3 font-bold">Call {site.phone}</a>
          </div>
        </div>
      </main>
      <Footer/>
    </>
  );
}
