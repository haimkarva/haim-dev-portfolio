import {
  Mail,
  ExternalLink,
  Download,
  Printer,
  Table,
  Terminal,
  Code2,
  Smartphone,
  Server,
  Wallet,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  SITE_INFO,
  FEATURED_PROJECTS,
  AUTOMATION_TOOLS,
  TECH_STACK,
  type AutomationItem,
} from "@/data/projects";
import CopyEmailButton from "@/components/CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";

const automationIcons: Record<AutomationItem["icon"], React.ReactNode> = {
  printer: <Printer className="h-5 w-5 text-indigo-400" />,
  spreadsheet: <Table className="h-5 w-5 text-emerald-400" />,
  terminal: <Terminal className="h-5 w-5 text-amber-400" />,
};

const projectVisuals: Record<
  string,
  { icon: React.ReactNode; gradient: string; glow: string }
> = {
  "shift-salary-tracker": {
    icon: <Smartphone className="h-8 w-8 text-indigo-300" />,
    gradient: "from-indigo-600/25 via-fuchsia-600/15 to-slate-950",
    glow: "group-hover:border-indigo-500/50 group-hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.3)]",
  },
  "spiral-splitter": {
    icon: <Server className="h-8 w-8 text-cyan-300" />,
    gradient: "from-cyan-500/25 via-blue-600/15 to-slate-950",
    glow: "group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.3)]",
  },
  "expense-revenue-api": {
    icon: <Wallet className="h-8 w-8 text-emerald-300" />,
    gradient: "from-emerald-500/25 via-teal-600/15 to-slate-950",
    glow: "group-hover:border-emerald-500/50 group-hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]",
  },
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#030712] text-slate-100 selection:bg-indigo-500/40">
      {/* Cyber Background Grid + Glows */}
      <div className="bg-cyber-grid pointer-events-none fixed inset-0 -z-10" />
      <div className="pointer-events-none fixed -top-40 left-1/4 -z-10 h-[500px] w-[600px] rounded-full bg-indigo-600/20 blur-[140px]" />
      <div className="pointer-events-none fixed top-20 right-1/4 -z-10 h-[400px] w-[500px] rounded-full bg-cyan-500/15 blur-[140px]" />

      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <a
            href="#"
            className="font-mono text-base font-bold tracking-tight text-white transition hover:text-cyan-300"
          >
            &lt;
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
              {SITE_INFO.brand}
            </span>{" "}
            /&gt;
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-400 sm:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#automation" className="transition hover:text-white">
              Automation
            </a>
            <a href="#stack" className="transition hover:text-white">
              Stack
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Split: Copy + Terminal Window */}
        <section className="grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Available for Junior Fullstack &amp; Mobile Roles
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Building{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                fast apps
              </span>{" "}
              &amp; clean automation.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {SITE_INFO.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={SITE_INFO.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>

          {/* Cool Developer Terminal Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/90 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-slate-900/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  haim@ubuntu: ~/portfolio
                </span>
              </div>
              <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
                <p>
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-cyan-300">~</span> whoami
                </p>
                <p className="text-slate-300">
                  Haim — Fullstack &amp; Mobile Developer
                </p>

                <p className="pt-1">
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-cyan-300">~</span> cat stack.json
                </p>
                <div className="rounded-lg border border-white/5 bg-black/40 p-3 text-slate-300">
                  <p>
                    <span className="text-indigo-400">&quot;web&quot;</span>:{" "}
                    <span className="text-amber-300">
                      [&quot;Next.js&quot;, &quot;TS&quot;]
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-indigo-400">&quot;mobile&quot;</span>:{" "}
                    <span className="text-amber-300">
                      [&quot;React Native&quot;, &quot;Expo&quot;]
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-indigo-400">&quot;backend&quot;</span>
                    :{" "}
                    <span className="text-amber-300">
                      [&quot;Node.js&quot;, &quot;FastAPI&quot;]
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-indigo-400">&quot;ops&quot;</span>:{" "}
                    <span className="text-amber-300">
                      [&quot;Linux&quot;, &quot;Bash&quot;, &quot;PS1&quot;]
                    </span>
                  </p>
                </div>

                <p className="pt-1 text-slate-400">
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-cyan-300">~</span>{" "}
                  <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Featured Projects */}
        <section
          id="projects"
          className="scroll-mt-24 border-t border-white/10 py-20"
        >
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10">
              <Code2 className="h-4 w-4 text-indigo-400" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => {
              const visual = projectVisuals[project.id] ?? {
                icon: <Code2 className="h-8 w-8 text-indigo-300" />,
                gradient: "from-indigo-500/20 to-slate-950",
                glow: "group-hover:border-indigo-500/50",
              };
              const isFlagship = index === 0;

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${visual.glow} ${
                    isFlagship ? "md:col-span-2 md:flex-row" : ""
                  }`}
                >
                  {/* Visual Banner */}
                  <div
                    className={`flex items-center justify-center border-white/10 bg-gradient-to-br ${visual.gradient} ${
                      isFlagship
                        ? "border-b p-10 md:w-2/5 md:border-b-0 md:border-r"
                        : "h-36 border-b"
                    }`}
                  >
                    <div className="rounded-2xl border border-white/15 bg-black/40 p-4 shadow-xl backdrop-blur-md transition duration-300 group-hover:scale-110">
                      {visual.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                          {project.title}
                        </h3>
                        {isFlagship && (
                          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                            Flagship
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      <p className="mt-4 rounded-xl border border-white/5 bg-black/40 p-3.5 text-xs leading-relaxed text-slate-300">
                        <span className="font-semibold text-cyan-300">
                          Highlight:{" "}
                        </span>
                        {project.highlight}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center gap-5 border-t border-white/10 pt-4 text-sm">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition hover:text-white"
                          >
                            <GithubIcon className="h-4 w-4" />
                            Source Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-cyan-400 transition hover:text-cyan-300"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Automation & Scripting Corner */}
        <section
          id="automation"
          className="scroll-mt-24 border-t border-white/10 py-20"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Automation &amp; Scripting
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Real-world scripts built to eliminate repetitive manual work.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AUTOMATION_TOOLS.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/70"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/50 transition group-hover:scale-110">
                  {automationIcons[item.icon]}
                </div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  {item.tech}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section
          id="stack"
          className="scroll-mt-24 border-t border-white/10 py-20"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tech Stack
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-sm"
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact / Footer */}
        <footer
          id="contact"
          className="scroll-mt-24 border-t border-white/10 py-20"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/60 via-slate-900/80 to-cyan-950/40 p-8 sm:p-10">
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Let&apos;s build something.
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Open to Junior Fullstack / Backend opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <CopyEmailButton email={SITE_INFO.email} />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <span className="font-mono">&lt;{SITE_INFO.brand} /&gt;</span>
            <span>Next.js · TypeScript · Tailwind CSS</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
