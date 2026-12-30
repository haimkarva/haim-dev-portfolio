"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Timer, CalendarDays, Moon, Receipt, FileText, SlidersHorizontal } from "lucide-react";

const screens = [
  { id: "home", title: "Live earnings", icon: Timer, detail: "Start a shift and watch the timer and earnings update together." },
  { id: "shifts", title: "Monthly shifts", icon: CalendarDays, detail: "Compare planned shifts with completed work and review the monthly totals." },
  { id: "breakdown", title: "Night shifts", icon: Moon, detail: "Adjust a break and see how the hours split across pay rates." },
  { id: "november", title: "Pay summary", icon: Receipt, detail: "Trace the estimated take-home pay back to individual earnings and deductions." },
  { id: "pdf", title: "PDF export", icon: FileText, detail: "Preview a monthly statement before sharing it from the device." },
  { id: "settings", title: "Pay settings", icon: SlidersHorizontal, detail: "Configure hourly pay, night premiums, weekly rest days and travel reimbursement." },
];

export default function Gallery() {
  const [index, select] = useState(0);
  const [hebrew, setHebrew] = useState(false);
  const screen = screens[index];
  const step = (delta: number) => select(i => (i + delta + screens.length) % screens.length);
  const arrow = "grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-black/30 hover:text-emerald-300";

  return (
    <section id="screens" aria-label="App screenshots" className="scroll-mt-6 grid overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 md:grid-cols-2">
      <div className="flex flex-col justify-center p-5 sm:p-10">
        <h2 className="text-2xl font-bold">Inside the app</h2>
        <div className="my-5 flex w-fit rounded-xl border border-white/10 bg-black p-1">
          {["English", "עברית"].map((language, i) => (
            <button key={language} lang={i ? "he" : "en"} aria-pressed={hebrew === Boolean(i)} onClick={() => setHebrew(Boolean(i))}
              className="min-h-11 rounded-lg px-5 text-sm text-zinc-400 aria-pressed:bg-zinc-800 aria-pressed:text-white">
              {language}
            </button>
          ))}
        </div>
        <div className="hidden md:grid">
          {screens.map(({id, title, icon: Icon}, i) => (
            <button key={id} aria-pressed={index === i} onClick={() => select(i)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-zinc-400 hover:text-white aria-pressed:bg-emerald-400/10 aria-pressed:text-emerald-300">
              <Icon size={18} />{title}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_center,#093c43,transparent_70%)] px-3 pb-7 md:pt-8">
        <div className="flex w-full max-w-96 items-center justify-evenly gap-2">
          <button aria-label="Previous screen" className={arrow} onClick={() => step(-1)}><ArrowLeft size={18}/></button>
          <div className="relative aspect-[1/2] w-full max-w-56 overflow-hidden rounded-[15%/7.5%] border-4 border-black shadow-2xl ring-1 ring-zinc-600">
            <Image key={screen.id + hebrew} src={`/shifttrack/${hebrew ? "he/" : ""}${screen.id}.png`} alt={`${screen.title} in ${hebrew ? "Hebrew" : "English"}`} fill sizes="224px" className="object-cover" />
          </div>
          <button aria-label="Next screen" className={arrow} onClick={() => step(1)}><ArrowRight size={18}/></button>
        </div>
        <div aria-live="polite" aria-atomic="true" className="min-h-24 max-w-xs text-center">
          <p className="font-medium"><span className="mr-2 font-mono text-xs text-emerald-300">{index + 1} / {screens.length}</span>{screen.title}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{screen.detail}</p>
        </div>
      </div>
    </section>
  );
}
