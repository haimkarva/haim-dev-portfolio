import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowDown, Database, Calculator, Languages } from "lucide-react";
import ShiftTrackPreview from "@/components/ShiftTrackPreview";
import Gallery from "./Gallery";

export const metadata = {
  title: "ShiftTrack – Hours & Pay | haim-dev",
  description: "How I built an Android shift tracker with live pay estimates, overnight calculations and Hebrew and English layouts.",
};

const layers = [
  { icon: Languages, title: "Interface", stack: "React Native · Expo · i18n-js", text: "The same screens support English and Hebrew. In Hebrew, the navigation, labels and controls follow a right-to-left layout." },
  { icon: Calculator, title: "Pay calculations", stack: "TypeScript", text: "Payroll services apply the rate in effect when a shift started. Tests compare live estimates, individual shifts and monthly totals across overtime bands." },
  { icon: Database, title: "Storage and reports", stack: "SQLite · Expo Print · Expo Sharing", text: "Shift records stay on the device. A separate service turns the monthly summary into a PDF that the user can preview and share." },
];

const back = <Link href="/#projects" className="inline-flex items-center gap-2 py-3 text-sm text-zinc-300 hover:text-emerald-300"><ArrowLeft size={16}/> Back to projects</Link>;

export default function ShiftTrackPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <nav className="flex items-center justify-between border-b border-white/10 py-4">
          {back}
          <span className="font-mono text-sm text-emerald-400">haim-dev</span>
        </nav>
        <header className="group flex flex-col items-stretch gap-8 py-12 md:flex-row md:py-20">
          <div className="flex-1 self-center">
            <div className="flex items-center gap-3 font-mono text-xs text-emerald-300">
              <Image src="/shifttrack/icon.png" alt="" width={48} height={48} className="rounded-xl" />
              Android / Personal project
            </div>
            <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">Shift<span className="text-emerald-400">Track</span></h1>
            <p className="mt-4 text-xl font-medium">What did I earn on this shift?</p>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">For hourly workers, a single shift can include a break, overtime and a night premium. I built ShiftTrack to show how those hours add up, from the moment you clock in to the end of the month.</p>
            <a href="#screens" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-black hover:bg-emerald-300">Explore the screens <ArrowDown size={16}/></a>
          </div>
          <ShiftTrackPreview />
        </header>
        <Gallery />
        <section className="py-16">
          <h2 className="text-3xl font-bold">How it works</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {layers.map(({icon: Icon, title, stack, text}) => (
              <article key={title} className="border-t border-white/10 pt-5">
                <Icon className="text-emerald-400" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="my-2 font-mono text-xs leading-5 text-emerald-300">{stack}</p>
                <p className="text-sm leading-6 text-zinc-400">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="grid gap-8 rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-10 md:grid-cols-2">
          <article>
            <h2 className="text-xl font-bold">A shift across midnight</h2>
            <p className="mt-4 font-mono text-sm text-emerald-300">21:00 → 06:00 · 30 min break</p>
            <p className="mt-3 leading-7 text-zinc-400">The example in the gallery spans nine hours. After the break, 8 hours and 30 minutes count toward pay. ShiftTrack keeps the original start date for rate changes and counts daily travel reimbursement once, even when work continues into the next day.</p>
          </article>
          <article>
            <h2 className="text-xl font-bold">Switching months quickly</h2>
            <p className="mt-4 font-mono text-sm text-emerald-300">November → December</p>
            <p className="mt-3 leading-7 text-zinc-400">What if November finishes loading after December? I gave each request a sequence number. Only the latest request can update the month cache, so a slow response can’t replace the month the user just selected.</p>
          </article>
        </section>
        <section className="py-14">
          <span className="rounded-full bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">Google Play · Closed testing</span>
          <h2 className="mt-5 text-2xl font-bold">From local testing to Android release</h2>
          <p className="mt-3 max-w-2xl leading-7 text-zinc-400">After testing overnight pay, shift conflicts and month changes, I signed the Android App Bundle and released version 1.0.0 to a closed group on Google Play. Access is currently limited to testers.</p>
        </section>
        <footer className="border-t border-white/10 py-5">{back}</footer>
      </div>
    </main>
  );
}
