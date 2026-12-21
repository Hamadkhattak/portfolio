import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Github,
  Info,
} from "lucide-react";
import { MuqayyimArchVisual } from "@/components/MuqayyimArchVisual";
import {
  getProjectBySlug,
  getSiteUrl,
  PROJECTS,
  SITE_CONFIG,
} from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const siteUrl = getSiteUrl();
  const canonicalPath = `/projects/${project.slug}`;

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      title: `${project.seoTitle} | ${SITE_CONFIG.name}`,
      description: project.seoDescription,
      url: `${siteUrl}${canonicalPath}`,
      images: project.screenshots[0]
        ? [{ url: project.screenshots[0].src, width: 1280, height: 720, alt: project.screenshots[0].alt }]
        : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: `${project.title} — ${project.subtitle}`,
    description: project.seoDescription,
    url: `${siteUrl}/projects/${project.slug}`,
    codeRepository: project.links.github,
    programmingLanguage: project.stack,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: siteUrl,
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2a2a32] pb-4 text-xs">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#111114] px-3 py-1.5 text-[#00e5a0] hover:border-[#00e5a0] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          cd .. (all projects)
        </Link>
        <span className="text-[#8f8fa3]">
          route: <span className="text-[#f5c518]">/projects/{project.slug}</span>
        </span>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="text-xs font-semibold text-[#00e5a0] tracking-wider">
          {project.index} // {project.tag}
        </div>
        <h1 className="font-display text-3xl font-extrabold text-[#f4f4f8] sm:text-5xl tracking-tight">
          {project.title}
        </h1>
        <p className="text-sm sm:text-base font-medium text-[#f5c518]">
          {project.subtitle}
        </p>
        <p className="max-w-3xl text-xs sm:text-sm leading-relaxed text-[#a8a8ba]">
          {project.overview}
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#00e5a0] px-4 py-2 text-xs font-bold text-[#0a0a0b] hover:shadow-[0_0_20px_rgba(0,229,160,0.4)] transition-all"
            >
              [{project.links.liveLabel?.toUpperCase() || "LIVE_DEMO"} ↗]
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.links.liveSecondary && (
            <a
              href={project.links.liveSecondary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[#00e5a0]/70 bg-[#00e5a0]/10 px-4 py-2 text-xs font-semibold text-[#00e5a0] hover:bg-[#00e5a0]/20 transition-all"
            >
              [{project.links.liveSecondaryLabel?.toUpperCase() || "LIVE_2"} ↗]
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#18181d] px-4 py-2 text-xs font-semibold text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-all"
            >
              <Github className="h-3.5 w-3.5" />
              [SOURCE_CODE]
            </a>
          )}
          {project.links.githubSecondary && (
            <a
              href={project.links.githubSecondary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#18181d] px-4 py-2 text-xs font-semibold text-[#e8e8f0] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-all"
            >
              <Github className="h-3.5 w-3.5" />
              [{project.links.githubSecondaryLabel?.toUpperCase() || "ADMIN_REPO"}]
            </a>
          )}
          {project.links.tests && (
            <a
              href={project.links.tests}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[#f5c518]/50 bg-[#f5c518]/10 px-4 py-2 text-xs font-semibold text-[#f5c518] hover:bg-[#f5c518]/20 transition-all"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              [E2E_TESTS]
            </a>
          )}
        </div>
      </header>

      {/* Screenshots / Architecture visual */}
      <section className="space-y-4">
        {project.screenshots.length > 0 ? (
          <div
            className={`grid gap-5 ${
              project.screenshots.length > 1 ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {project.screenshots.map((shot) => (
              <div
                key={shot.src}
                className="overflow-hidden rounded-lg border border-[#2a2a32] bg-[#111114]"
              >
                <div className="flex items-center justify-between border-b border-[#2a2a32] bg-[#141418] px-3.5 py-2 text-xs text-[#8f8fa3]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f5c518]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00e5a0]" />
                  </div>
                  <span className="truncate max-w-[70%]">{shot.label}</span>
                  {shot.url ? (
                    <a
                      href={shot.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00e5a0] hover:underline"
                    >
                      open ↗
                    </a>
                  ) : (
                    <span />
                  )}
                </div>
                <div className="relative aspect-[16/9] w-full bg-[#0a0a0b]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    priority
                    sizes={
                      project.screenshots.length > 1
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "100vw"
                    }
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-[#2a2a32] bg-[#111114]">
            <div className="flex items-center justify-between border-b border-[#2a2a32] bg-[#141418] px-3.5 py-2 text-xs text-[#8f8fa3]">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f5c518]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00e5a0]" />
              </div>
              <span>muqayyim-microservices-overview.svg</span>
              <span className="text-[#00e5a0]">FYP</span>
            </div>
            <div className="min-h-[260px] flex items-center">
              <MuqayyimArchVisual />
            </div>
          </div>
        )}
      </section>

      {/* Demo access callout (if deployed) */}
      {project.demoAccess && project.demoAccess.length > 0 && (
        <section className="rounded-lg border border-[#00e5a0]/35 bg-[#00e5a0]/5 p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#00e5a0]">
            <Info className="h-4 w-4" />
            <span>{project.links.liveLabel === "Live App" ? "// LIVE_APP_ACCESS" : "// LIVE_DEMO_ACCESS"}</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#d4d4dc]">
            {project.demoAccess.map((line) => (
              <li key={line}>→ {line}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Problem & Approach */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-5 space-y-2">
          <h2 className="text-xs font-bold text-[#f5c518] tracking-wider">
            // PROBLEM_STATEMENT
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-[#b4b4c4]">
            {project.problem}
          </p>
        </div>
        <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-5 space-y-2">
          <h2 className="text-xs font-bold text-[#00e5a0] tracking-wider">
            // ENGINEERING_APPROACH
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-[#b4b4c4]">
            {project.approach}
          </p>
        </div>
      </section>

      {/* System Architecture + SEO spec */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-[#2a2a32] bg-[#111114] p-5">
          <h2 className="mb-3 text-xs font-bold text-[#00e5a0] tracking-wider">
            // SYSTEM_ARCHITECTURE.TXT
          </h2>
          <pre className="overflow-x-auto rounded border border-[#1f1f26] bg-[#0a0a0b] p-4 text-[11px] sm:text-xs leading-relaxed text-[#d4d4dc]">
            {project.architecture}
          </pre>
        </div>

        <div className="rounded-lg border border-[#2a2a32] bg-[#111114] p-5 space-y-3">
          <h2 className="text-xs font-bold text-[#00e5a0] tracking-wider">
            // PAGE_SEO_SPEC
          </h2>
          <dl className="space-y-2 text-xs text-[#a0a0b4]">
            <div>
              <dt className="text-[#f5c518]">&lt;title&gt;</dt>
              <dd className="text-[#d4d4dc] mt-0.5">{project.seoTitle}</dd>
            </div>
            <div>
              <dt className="text-[#f5c518]">canonical</dt>
              <dd className="text-[#d4d4dc] mt-0.5 break-all">
                /projects/{project.slug}
              </dd>
            </div>
            <div>
              <dt className="text-[#f5c518]">schema.org</dt>
              <dd className="text-[#d4d4dc] mt-0.5">SoftwareSourceCode</dd>
            </div>
            <div>
              <dt className="text-[#f5c518]">rendering</dt>
              <dd className="text-[#d4d4dc] mt-0.5">Static (SSG) + Metadata API</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Highlights */}
      <section className="rounded-lg border border-[#2a2a32] bg-[#111114] p-6 space-y-3">
        <h2 className="text-xs font-bold text-[#00e5a0] tracking-wider">
          // KEY_HIGHLIGHTS
        </h2>
        <ul className="space-y-2.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#d4d4dc]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00e5a0]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tech Stack */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold text-[#00e5a0] tracking-wider">
          // TECH_STACK
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#2a2a32] bg-[#18181d] px-3 py-1.5 text-xs text-[#e8e8f0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Project pagination"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2a32] pt-6 text-xs"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#111114] px-4 py-2.5 text-[#d4d4dc] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {prevProject.index} · {prevProject.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded border border-[#2a2a32] bg-[#111114] px-4 py-2.5 text-[#d4d4dc] hover:border-[#00e5a0] hover:text-[#00e5a0] transition-colors"
          >
            <span>
              {nextProject.index} · {nextProject.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </nav>
    </div>
  );
}
