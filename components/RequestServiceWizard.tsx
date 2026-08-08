"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { requestServiceSchema, type RequestServiceValues } from "@/lib/request-schema";

const steps = ["Service","Schedule","Customer Information"];

export default function RequestServiceWizard() {
  const router = useRouter();
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const presetSystem = params.get("system") || "";

  const form = useForm<RequestServiceValues>({
    resolver: zodResolver(requestServiceSchema),
    defaultValues: {
      service:"Heating",
      system:presetSystem,
      preferredDate:"",
      timeWindow:"Morning",
      firstName:"",
      lastName:"",
      email:"",
      phone:"",
      address:"",
      city:"",
      zip:"",
      message:"",
      estimateLow: params.get("estimateLow") ? Number(params.get("estimateLow")) : undefined,
      estimateHigh: params.get("estimateHigh") ? Number(params.get("estimateHigh")) : undefined
    }
  });

  const fieldsByStep = useMemo(() => [
    ["service","system"] as const,
    ["preferredDate","timeWindow"] as const,
    ["firstName","lastName","email","phone","address","city","zip","message"] as const
  ], []);

  async function next() {
    const ok = await form.trigger(fieldsByStep[step] as any);
    if (ok) setStep(s => Math.min(2, s + 1));
  }

  async function submit(values:RequestServiceValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/request-service", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(values)
      });
      if (!res.ok) throw new Error("Unable to submit request");
      router.push("/request-service/success");
    } catch {
      form.setError("root", {message:"We could not submit your request. Please try again or call ColdNest."});
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-orange";

  return (
    <div className="mx-auto max-w-4xl">
      <div className="grid grid-cols-3 gap-2">
        {steps.map((label,i) => (
          <div key={label} className="text-center">
            <div className={`mx-auto grid size-9 place-items-center rounded-full text-sm font-bold ${i <= step ? "bg-orange text-white":"bg-slate-200 text-slate-500"}`}>{i+1}</div>
            <p className={`mt-2 text-xs font-semibold sm:text-sm ${i <= step ? "text-navy":"text-slate-400"}`}>{label}</p>
          </div>
        ))}
      </div>

      <form onSubmit={form.handleSubmit(submit)} className="mt-10 rounded-4xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
        {step === 0 && (
          <div>
            <h2 className="text-3xl font-bold">What can we help with?</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 font-semibold">Service
                <select {...form.register("service")} className={inputClass}>
                  <option>Heating</option><option>Cooling</option><option>Indoor Air Quality</option><option>Installation / Replacement</option><option>Other</option>
                </select>
              </label>
              <label className="grid gap-2 font-semibold">System
                <select {...form.register("system")} className={inputClass}>
                  <option value="">Choose system</option><option>Furnace</option><option>AC</option><option>Heat Pump</option><option>Mini Split</option><option>Boiler</option><option>Thermostat</option><option>Indoor Air Quality</option><option>Other</option>
                </select>
                {form.formState.errors.system && <span className="text-sm text-red-600">{form.formState.errors.system.message}</span>}
              </label>
            </div>
            {(form.watch("estimateLow") && form.watch("estimateHigh")) ? (
              <div className="mt-6 rounded-3xl bg-slate-50 p-5">
                <p className="font-bold">Estimator range carried into request</p>
                <p className="mt-1 text-slate-600">${form.watch("estimateLow")?.toLocaleString()} – ${form.watch("estimateHigh")?.toLocaleString()}</p>
              </div>
            ) : null}
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-3xl font-bold">Choose a preferred schedule</h2>
            <p className="mt-3 text-slate-600">This is a requested time, not an appointment guarantee. ColdNest will confirm availability.</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 font-semibold">Preferred Date
                <input type="date" {...form.register("preferredDate")} className={inputClass}/>
                {form.formState.errors.preferredDate && <span className="text-sm text-red-600">{form.formState.errors.preferredDate.message}</span>}
              </label>
              <label className="grid gap-2 font-semibold">Preferred Time Window
                <select {...form.register("timeWindow")} className={inputClass}>
                  <option>Morning</option><option>Afternoon</option><option>Evening</option>
                </select>
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-3xl font-bold">Your information</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {[
                ["firstName","First Name","text"],["lastName","Last Name","text"],["email","Email","email"],["phone","Phone","tel"],
                ["address","Street Address","text"],["city","City","text"],["zip","ZIP Code","text"]
              ].map(([name,label,type]) => (
                <label key={name} className={`grid gap-2 font-semibold ${name==="address" ? "sm:col-span-2":""}`}>
                  {label}
                  <input type={type} {...form.register(name as any)} className={inputClass}/>
                  {(form.formState.errors as any)[name] && <span className="text-sm text-red-600">{(form.formState.errors as any)[name].message}</span>}
                </label>
              ))}
              <label className="grid gap-2 font-semibold sm:col-span-2">Additional Details
                <textarea rows={5} {...form.register("message")} className={inputClass}/>
              </label>
            </div>
            {form.formState.errors.root && <p className="mt-5 rounded-2xl bg-red-50 p-4 text-red-700">{form.formState.errors.root.message}</p>}
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
              <CheckCircle2 className="size-4 text-orange"/> Submitting this form requests contact; it does not guarantee a specific appointment time.
            </div>
          </div>
        )}

        <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">
          <button type="button" onClick={() => setStep(s => Math.max(0,s-1))} disabled={step===0} className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-bold disabled:opacity-30">
            <ArrowLeft className="size-4"/> Back
          </button>
          {step < 2 ? (
            <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 font-bold text-white">
              Continue <ArrowRight className="size-4"/>
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="rounded-full bg-orange px-7 py-3 font-bold text-white disabled:opacity-60">
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
