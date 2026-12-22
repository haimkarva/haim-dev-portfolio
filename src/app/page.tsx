import {
  Mail,
  ExternalLink,
  Download,
  Printer,
  Table,
  Terminal,
  Code2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import {
  SITE_INFO,
  FEATURED_PROJECTS,
  AUTOMATION_TOOLS,
  TECH_STACK,
  type AutomationItem,
} from "@/data/projects";
import CopyEmailButton from "@/components/CopyEmailButton";

const automationIcons: Record<AutomationItem["icon"], React.ReactNode> = {
  printer: <Printer className="h-5 w-5 text-indigo-400" />,
  spreadsheet: <Table className="h-5 w-5 text-emerald-400" />,
  terminal: <Terminal className="h-5 w-5 text-amber-400" />,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-mono text-lg font-bold tracking-tight text-white"
          >
            &lt;{SITE_INFO.brand} /&gt;
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-400 sm:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#automation" className="transition hover:text-white">
              Automation
            </a>
            <a href="#stack" className="transition hover:text-white">
              Tech Stack
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-white"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            Open to Junior Fullstack &amp; Mobile Roles
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {SITE_INFO.role}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            {SITE_INFO.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              View Projects
            </a>
            <a
              href={SITE_INFO.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
          </div>
        </section>

        {/* Featured Projects */}
        <section
          id="projects"
          className="scroll-mt-20 border-t border-slate-800/80 py-16"
        >
          <div className="mb-8 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-indigo-400" />
            <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {project.description}
                  </p>
                  <p className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300">
                    <span className="font-semibold text-indigo-300">
                      Technical Highlight:{" "}
                    </span>
                    {project.highlight}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-slate-800/80 pt-4 text-sm">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
                      >
                        <GithubIcon className="h-4 w-4" />
                        Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-indigo-400 transition hover:text-indigo-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Automation & Scripting Corner */}
        <section
          id="automation"
          className="scroll-mt-20 border-t border-slate-800/80 py-16"
        >
          <h2 className="text-2xl font-bold text-white">
            Automation &amp; Scripting Corner
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Practical scripts and tooling built to eliminate repetitive manual
            work.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AUTOMATION_TOOLS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-slate-700"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950">
                  {automationIcons[item.icon]}
                </div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-indigo-300">
                  {item.tech}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section
          id="stack"
          className="scroll-mt-20 border-t border-slate-800/80 py-16"
        >
          <h2 className="text-2xl font-bold text-white">Tech Stack</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-slate-900/30 p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-sm text-slate-200"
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
          className="scroll-mt-20 border-t border-slate-800/80 py-16"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Let&apos;s connect
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Open to Junior Fullstack / Backend opportunities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={SITE_INFO.email} />
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-slate-800/60 pt-6 text-xs text-slate-500">
            <span className="font-mono">&lt;{SITE_INFO.brand} /&gt;</span>
            <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
