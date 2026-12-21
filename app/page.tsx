import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  SearchCheck,
  Terminal,
} from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MuqayyimArchVisual } from "@/components/MuqayyimArchVisual";
import { PROJECTS, SITE_CONFIG, SKILL_GROUPS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-16 sm:space-y-24">
      {/* ── HERO ── */}
      <section className="relative rounded-lg border border-[#2a2a32] bg-[#111114] overflow-hidden">
        {/* Window chrome bar */}
        <div className="flex items-center justify-between border-b border-[#2a2a32] bg-[#141418] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f5c518]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00e5a0]" />
            <span className="ml-2 text-[#8f8fa3]">~/hammad-khattak/profile.sh</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 text-[#00e5a0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00e5a0] status-pulse" />
            {SITE_CONFIG.availability.toUpperCase()}
          </span>
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="border-l-2 border-[#00e5a0] pl-5 sm:pl-7">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#8f8fa3]">
              <span>$ whoami --verbose</span>
              <span className="inline-flex sm:hidden items-center gap-1.5 rounded-full border border-[#00e5a0]/30 bg-[#00e5a0]/10 px-2.5 py-0.5 text-[11px] text-[#00e5a0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00e5a0] status-pulse" />
                {SITE_CONFIG.availability}
              </span>
            </div>

            <h1 className="font-mono text-2xl font-bold tracking-tight text-[#f4f4f8] sm:text-4xl lg:text-5xl leading-[1.12]">
              <span className="text-[#00e5a0]">&gt;</span>{" "}
              {SITE_CONFIG.name.toUpperCase().replace(" ", "_")}
              <span className="text-[#00e5a0] cursor-blink">_</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base font-medium text-[#00e5a0]">
              {SITE_CONFIG.role}
            </p>

            <p className="mt-3 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#a8a8ba]">
              {SITE_CONFIG.bio}
            </p>

            {/* Quick metadata line */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8f8fa3]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#00e5a0]" />
                {SITE_CONFIG.location}
              </span>
              <span>
                edu: <span className="text-[#e8e8f0]">COMSATS BS CS</span>
              </span>
              <span>
                cgpa: <span className="text-[#f5c518]">{SITE_CONFIG.education.cgpa}</span>
              </span>
              <span>
                grad: <span className="text-[#e8e8f0]">Jan 2027</span>
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded bg-[#00e5a0] px-4 py-2.5 text-xs font-bold tracking-wide text-[#0a0a0b] hover:shadow-[0_0_20px_rgba(0,229,160,0.4)] transition-all"
              >
                <Download className="h-3.5 w-3.5" />
                [DOWNLOAD_CV.PDF]
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded border border-[#00e5a0]/60 bg-[#00e5a0]/10 px-4 py-2.5 text-xs font-semibold text-[#00e5a0] hover:bg-[#00e5a0]/20 transition-all"
              >
                [VIEW_PROJECTS]
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#18181d] px-4 py-2.5 text-xs font-semibold text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-all"
              >
                <Github className="h-3.5 w-3.5" />
                [GITHUB ↗]
              </a>
              <CopyEmailButton email={SITE_CONFIG.email} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section id="projects" className="scroll-mt-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#2a2a32] pb-3">
          <div>
            <div className="text-xs text-[#00e5a0] tracking-wider mb-1">
              // 01. FEATURED_PROJECTS --count={PROJECTS.length}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f8]">
              Selected Engineering Work
            </h2>
          </div>
          <span className="text-xs text-[#8f8fa3]">
            Click any card for architecture &amp; case study
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => {
            const cover = project.screenshots[0];
            return (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#2a2a32] bg-[#111114] transition-all hover:border-[#00e5a0]/70 hover:shadow-[0_0_24px_rgba(0,229,160,0.08)]"
              >
                {/* Preview browser frame */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="block border-b border-[#2a2a32] bg-[#0d0d10]"
                >
                  <div className="flex items-center justify-between border-b border-[#1f1f26] bg-[#141418] px-3 py-1.5 text-[11px] text-[#8f8fa3]">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#3f3f4a]" />
                      <span className="h-2 w-2 rounded-full bg-[#3f3f4a]" />
                      <span className="h-2 w-2 rounded-full bg-[#3f3f4a]" />
                    </div>
                    <span className="truncate max-w-[70%]">
                      {cover ? cover.label : "architecture://muqayyim-microservices"}
                    </span>
                    <span className="text-[#00e5a0]">{project.index}</span>
                  </div>

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0a0b]">
                    {cover ? (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <MuqayyimArchVisual compact />
                    )}
                  </div>
                </Link>

                {/* Card body */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#00e5a0]">
                        {project.index} // {project.tag}
                      </span>
                      {project.links.live && (
                        <span className="rounded border border-[#00e5a0]/35 bg-[#00e5a0]/10 px-2 py-0.5 text-[#00e5a0]">
                          {project.links.liveSecondary ? "2 LIVE" : "LIVE"}
                        </span>
                      )}
                    </div>

                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="font-display text-xl font-bold text-[#f4f4f8] group-hover:text-[#00e5a0] transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="mt-0.5 text-xs text-[#f5c518]">{project.subtitle}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#a0a0b4]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Stack chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#2a2a32] bg-[#18181d] px-2 py-0.5 text-[11px] text-[#c8c8d4]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 6 && (
                        <span className="rounded border border-[#2a2a32] bg-[#18181d] px-2 py-0.5 text-[11px] text-[#8f8fa3]">
                          +{project.stack.length - 6}
                        </span>
                      )}
                    </div>

                    {/* Action row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1f1f26] pt-3 text-xs">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#00e5a0] hover:underline underline-offset-4"
                      >
                        [CASE_STUDY]
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-[#00e5a0]/40 px-2 py-1 text-[11px] text-[#00e5a0] hover:bg-[#00e5a0]/10 transition-colors"
                          >
                            {project.links.liveLabel || "Live"}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {project.links.liveSecondary && (
                          <a
                            href={project.links.liveSecondary}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-[#00e5a0]/40 px-2 py-1 text-[11px] text-[#00e5a0] hover:bg-[#00e5a0]/10 transition-colors"
                          >
                            Admin
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-[#2a2a32] px-2 py-1 text-[11px] text-[#c8c8d4] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-colors"
                          >
                            SRC
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── TECHNICAL SKILLS ── */}
      <section id="skills" className="scroll-mt-20 space-y-6">
        <div className="border-b border-[#2a2a32] pb-3">
          <div className="text-xs text-[#00e5a0] tracking-wider mb-1">
            // 02. TECHNICAL_SKILLS --groups={SKILL_GROUPS.length}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f8]">
            Stack &amp; Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.key}
              className="rounded-lg border border-[#2a2a32] bg-[#111114] p-5 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#1f1f26] pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f5c518]">
                  {group.label}
                </h3>
                <span className="text-[11px] text-[#666678]">
                  [{group.skills.length}]
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[#2a2a32] bg-[#18181d] px-2.5 py-1 text-xs text-[#d4d4dc]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EDUCATION & TECHNICAL SEO PROOF ── */}
      <section id="education" className="scroll-mt-20 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-6 space-y-4">
          <div className="text-xs text-[#00e5a0] tracking-wider">
            // 03. EDUCATION
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-[#f4f4f8]">
              {SITE_CONFIG.education.degree}
            </h2>
            <p className="text-sm text-[#c8c8d4]">
              {SITE_CONFIG.education.institution}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-xs text-[#8f8fa3]">
              <span>
                CGPA:{" "}
                <strong className="text-[#f5c518]">
                  {SITE_CONFIG.education.cgpa}
                </strong>
              </span>
              <span>
                Graduation:{" "}
                <strong className="text-[#e8e8f0]">
                  {SITE_CONFIG.education.graduation}
                </strong>
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#00e5a0] tracking-wider">
            <SearchCheck className="h-3.5 w-3.5" />
            <span>// TECHNICAL_SEO_IMPLEMENTATION</span>
          </div>
          <p className="text-xs leading-relaxed text-[#a0a0b4]">
            This portfolio itself is engineered with Next.js App Router SEO best
            practices: static route generation, canonical metadata, OpenGraph,
            and structured data.
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              href="/sitemap.xml"
              className="rounded border border-[#2a2a32] bg-[#18181d] px-3 py-2 text-[#d4d4dc] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-colors"
            >
              /sitemap.xml ↗
            </Link>
            <Link
              href="/robots.txt"
              className="rounded border border-[#2a2a32] bg-[#18181d] px-3 py-2 text-[#d4d4dc] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-colors"
            >
              /robots.txt ↗
            </Link>
            <div className="rounded border border-[#2a2a32] bg-[#18181d] px-3 py-2 text-[#8f8fa3]">
              JSON-LD: <span className="text-[#00e5a0]">Person</span>
            </div>
            <div className="rounded border border-[#2a2a32] bg-[#18181d] px-3 py-2 text-[#8f8fa3]">
              SSG Routes: <span className="text-[#00e5a0]">5 pages</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="scroll-mt-20 rounded-lg border border-[#00e5a0]/40 bg-[#111114] p-6 sm:p-10"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs text-[#00e5a0] tracking-wider">
              <Terminal className="h-3.5 w-3.5" />
              <span>// 04. CONTACT --status=open</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f4f8]">
              Let&apos;s build something reliable.
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#a0a0b4]">
              {SITE_CONFIG.availability}. Reach out directly for Next.js, Node.js,
              AI integration, or Technical SEO projects and full-time roles.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#c8c8d4]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#00e5a0] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#00e5a0]" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#00e5a0] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#00e5a0]" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <CopyEmailButton email={SITE_CONFIG.email} variant="primary" />
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded border border-[#00e5a0]/60 bg-[#00e5a0]/10 px-3.5 py-2 text-xs font-semibold text-[#00e5a0] hover:bg-[#00e5a0]/20 transition-all"
            >
              <Mail className="h-3.5 w-3.5" />
              [MAILTO]
            </a>
            <a
              href={SITE_CONFIG.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#18181d] px-3.5 py-2 text-xs font-semibold text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              [CV.PDF]
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
