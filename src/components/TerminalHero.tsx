"use client";

import { useEffect, useState } from "react";

export default function TerminalHero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1000),
      setTimeout(() => setStep(3), 1700),
      setTimeout(() => setStep(4), 2300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="animate-float overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b]/95 shadow-2xl shadow-black/70 transition duration-300 hover:border-emerald-500/40">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="font-mono text-xs text-zinc-500">
          haim@ubuntu: ~/haim-dev
        </span>
      </div>

      <div className="min-h-[250px] space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
        <p className="transition-opacity duration-300">
          <span className="text-emerald-400">➜</span>{" "}
          <span className="text-zinc-500">~</span> whoami
        </p>

        {step >= 1 && (
          <p className="animate-fade-in-up text-zinc-200">
            Haim — Fullstack &amp; Mobile Developer
          </p>
        )}

        {step >= 2 && (
          <p className="animate-fade-in-up pt-1">
            <span className="text-emerald-400">➜</span>{" "}
            <span className="text-zinc-500">~</span> cat stack.json
          </p>
        )}

        {step >= 3 && (
          <div className="animate-fade-in-up rounded-xl border border-zinc-800/80 bg-black/50 p-3.5 text-zinc-300">
            <p>
              <span className="text-emerald-400">&quot;web&quot;</span>:{" "}
              <span className="text-zinc-300">
                [&quot;Next.js&quot;, &quot;TS&quot;]
              </span>
              ,
            </p>
            <p>
              <span className="text-emerald-400">&quot;mobile&quot;</span>:{" "}
              <span className="text-zinc-300">
                [&quot;React Native&quot;, &quot;Expo&quot;]
              </span>
              ,
            </p>
            <p>
              <span className="text-emerald-400">&quot;backend&quot;</span>:{" "}
              <span className="text-zinc-300">
                [&quot;Node.js&quot;, &quot;FastAPI&quot;]
              </span>
              ,
            </p>
            <p>
              <span className="text-emerald-400">&quot;ops&quot;</span>:{" "}
              <span className="text-zinc-300">
                [&quot;Linux&quot;, &quot;Bash&quot;, &quot;PS1&quot;]
              </span>
            </p>
          </div>
        )}

        {step >= 4 && (
          <p className="animate-fade-in-up pt-1">
            <span className="text-emerald-400">➜</span>{" "}
            <span className="text-zinc-500">~</span>{" "}
            <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400 align-middle" />
          </p>
        )}
      </div>
    </div>
  );
}
