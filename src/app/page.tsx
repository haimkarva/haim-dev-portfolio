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
  printer: <Printer className="h-5 w-5 text-emerald-400" />,
  spreadsheet: <Table className="h-5 w-5 text-emerald-400" />,
  terminal: <Terminal className="h-5 w-5 text-emerald-400" />,
};

const projectIcons: Record<string, React.ReactNode> = {
  "shift-salary-tracker": <Smartphone className="h-8 w-8 text-emerald-400" />,
  "spiral-splitter": <Server className="h-8 w-8 text-emerald-400" />,
  "expense-revenue-api": <Wallet className="h-8 w-8 text-emerald-400" />,
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050507] text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Terminal Grid & Subtle Emerald Glow */}
      <div className="bg-terminal-grid pointer-events-none fixed inset-0 -z-10" />
      <div className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />

      {/* Floating Navbar with h_ Brand Mark */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-zinc-800/80 bg-[#09090b]/85 px-5 py-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/50 bg-zinc-950 font-mono text-sm font-bold text-emerald-400 shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)] transition group-hover:border-emerald-400">
              h_
            </span>
            <span className="font-mono text-base font-bold tracking-tight text-white">
              {SITE_INFO.brand}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-zinc-400 sm:flex">
            <a href="#projects" className="transition hover:text-emerald-400">
              Projects
            </a>
            <a href="#automation" className="transition hover:text-emerald-400">
              Automation
            </a>
            <a href="#stack" className="transition hover:text-emerald-400">
              Stack
            </a>
            <a href="#contact" className="transition hover:text-emerald-400">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800/80 hover:text-emerald-400"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800/80 hover:text-emerald-400"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Split: Strong Brand Copy + Ubuntu Terminal */}
        <section className="grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              Haim · Fullstack, Mobile &amp; Automation
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Code that ships.
              <br />
              <span className="text-emerald-400">Scripts that kill</span> manual
              work.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {SITE_INFO.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={SITE_INFO.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/50 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>

          {/* Ubuntu Terminal Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b]/95 shadow-2xl shadow-black/70">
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
              <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
                <p>
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-zinc-500">~</span> whoami
                </p>
                <p className="text-zinc-200">
                  Haim — Fullstack &amp; Mobile Developer
                </p>

                <p className="pt-1">
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-zinc-500">~</span> cat stack.json
                </p>
                <div className="rounded-xl border border-zinc-800/80 bg-black/50 p-3.5 text-zinc-300">
                  <p>
                    <span className="text-emerald-400">&quot;web&quot;</span>:{" "}
                    <span className="text-zinc-300">
                      [&quot;Next.js&quot;, &quot;TS&quot;]
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-emerald-400">&quot;mobile&quot;</span>
                    :{" "}
                    <span className="text-zinc-300">
                      [&quot;React Native&quot;, &quot;Expo&quot;]
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-emerald-400">
                      &quot;backend&quot;
                    </span>
                    :{" "}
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

                <p className="pt-1">
                  <span className="text-emerald-400">➜</span>{" "}
                  <span className="text-zinc-500">~</span>{" "}
                  <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400 align-middle" />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Featured Projects */}
        <section
          id="projects"
          className="scroll-mt-24 border-t border-zinc-800/80 py-20"
        >
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10">
              <Code2 className="h-4 w-4 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => {
              const icon = projectIcons[project.id] ?? (
                <Code2 className="h-8 w-8 text-emerald-400" />
              );
              const isFlagship = index === 0;

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.25)] ${
                    isFlagship ? "md:col-span-2 md:flex-row" : ""
                  }`}
                >
                  {/* Visual Banner */}
                  <div
                    className={`flex items-center justify-center border-zinc-800/80 bg-gradient-to-br from-emerald-500/10 via-zinc-950 to-zinc-950 ${
                      isFlagship
                        ? "border-b p-10 md:w-2/5 md:border-b-0 md:border-r"
                        : "h-36 border-b"
                    }`}
                  >
                    <div className="rounded-2xl border border-emerald-500/20 bg-zinc-950/90 p-4 shadow-xl transition duration-300 group-hover:scale-110 group-hover:border-emerald-400/50">
                      {icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-white transition group-hover:text-emerald-400">
                          {project.title}
                        </h3>
                        {isFlagship && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                            Flagship
                          </span>
                        )}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <p className="mt-4 rounded-xl border border-zinc-800 bg-black/40 p-3.5 text-xs leading-relaxed text-zinc-300">
                        <span className="font-mono font-semibold text-emerald-400">
                          // highlight:{" "}
                        </span>
                        {project.highlight}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center gap-5 border-t border-zinc-800/80 pt-4 text-sm">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-zinc-300 transition hover:text-emerald-400"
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
                            className="inline-flex items-center gap-1.5 font-medium text-emerald-400 transition hover:text-emerald-300"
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
          className="scroll-mt-24 border-t border-zinc-800/80 py-20"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Automation &amp; Scripting
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Real-world scripts built to eliminate repetitive manual work.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AUTOMATION_TOOLS.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 transition group-hover:border-emerald-500/40">
                  {automationIcons[item.icon]}
                </div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-emerald-400">
                  {item.tech}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section
          id="stack"
          className="scroll-mt-24 border-t border-zinc-800/80 py-20"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tech Stack
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-200 transition hover:border-emerald-500/40 hover:text-emerald-300"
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
          className="scroll-mt-24 border-t border-zinc-800/80 py-20"
        >
          <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-emerald-950/30 via-zinc-900/80 to-zinc-950 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Let&apos;s build something.
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Open to Junior Fullstack / Backend opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <CopyEmailButton email={SITE_INFO.email} />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/60 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
            <span className="flex items-center gap-2">
              <span className="text-emerald-400">h_</span>
              {SITE_INFO.brand}
            </span>
            <span>Next.js · TypeScript · Tailwind CSS</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
