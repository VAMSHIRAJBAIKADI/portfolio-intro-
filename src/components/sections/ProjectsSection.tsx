import { ArrowUpRight, Expand, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  image: string;
  accentColor: string;
  liveUrl?: string;
  githubUrl?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'api-doc-agent',
    index: '01',
    title: 'API DOCUMENTATION AGENT',
    category: 'OpenAPI · Prototype',
    description:
      'A prototype for parsing, validating and managing API documentation from OpenAPI specifications.',
    image: '/src/assets/images/project_openapi_4k_dark_1796460176673.jpg',
    accentColor: '#8B5CF6',
    liveUrl: 'https://api-documentation-agent-weld.vercel.app',
    githubUrl: 'https://github.com/VAMSHIRAJBAIKADI/api-documentation-agent',
  },
  {
    id: 'prasanth-law-chambers',
    index: '02',
    title: 'PRASANTH LAW CHAMBERS',
    category: 'Next.js · Responsive Web',
    description: 'A responsive legal-services website developed using Next.js.',
    image: 'https://i.pinimg.com/1200x/ba/d4/e0/bad4e0fb7a0a4d48a3ee1ae2250f0749.jpg',
    accentColor: '#3B82F6',
    liveUrl: 'https://prasanth-law-chambers-oest.vercel.app',
    githubUrl: 'https://github.com/VAMSHIRAJBAIKADI/PRASANTH-LAW-CHAMBERS-',
  },
  {
    id: 'ai-business-website',
    index: '03',
    title: 'AI-BASED BUSINESS WEBSITE',
    category: 'AI-Assisted Workflow · Responsive Web',
    description:
      'A responsive business website developed using AI-assisted development workflows.',
    image: '/src/assets/images/project_business_4k_dark_1796460177505.jpg',
    accentColor: '#A3E635',
  },
];

function ProjectImage({
  src,
  alt,
  title,
  accentColor,
}: {
  src: string;
  alt: string;
  title: string;
  accentColor: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#0A0A0A]"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, ${accentColor}26, #050505 75%)`,
        }}
      >
        <p className="font-display text-2xl font-bold text-white">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
    />
  );
}

export function ProjectsSection() {
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProject]);

  const featured = PROJECTS[0];
  const secondary = PROJECTS.slice(1);

  return (
    <section
      id="projects"
      className="relative bg-[#050505] text-white py-24 lg:py-36 border-t border-white/10"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#3B82F6]">
              03. My Digital Lab
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight text-white text-balance">
              THINGS I&apos;VE
              <span className="block text-[#8B5CF6]">BUILT.</span>
            </h2>
          </div>
          <p className="max-w-md text-base text-[#A1A1AA] leading-relaxed">
            Selected prototypes and responsive web projects crafted while learning software
            architecture and AI-assisted development.
          </p>
        </motion.div>

        {/* Flagship Project 01 Spread */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 group rounded-3xl bg-[#111111] text-white border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div
            className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] overflow-hidden cursor-pointer bg-[#0A0A0A]"
            data-cursor="view"
            onClick={() => setLightboxProject(featured)}
          >
            <ProjectImage
              src={featured.image}
              alt={featured.title}
              title={featured.title}
              accentColor={featured.accentColor}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxProject(featured);
              }}
              aria-label={`Expand ${featured.title} preview`}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#050505]/90 text-white border border-white/20 flex items-center justify-center hover:bg-[#8B5CF6] transition-colors"
            >
              <Expand className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#A1A1AA]">
                <span className="font-mono-code text-[#A3E635]">PROJECT {featured.index}</span>
                <span>{featured.category}</span>
              </div>

              <h3 className="mt-6 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {featured.title}
              </h3>

              <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                {featured.description}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              {featured.liveUrl && (
                <MagneticButton
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#A3E635] hover:bg-[#bef264] text-[#050505] text-xs font-bold tracking-wide transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              )}
              {featured.githubUrl && (
                <MagneticButton
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full border border-white/20 hover:border-white text-white text-xs font-bold tracking-wide transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </MagneticButton>
              )}
            </div>
          </div>
        </motion.article>

        {/* Projects 02 & 03 Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl bg-[#111111] border border-white/10 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0A0A0A]">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website`}
                    data-cursor="view"
                    className="block w-full h-full relative"
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      accentColor={project.accentColor}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </a>
                ) : (
                  <div
                    className="w-full h-full cursor-pointer relative"
                    data-cursor="view"
                    onClick={() => setLightboxProject(project)}
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      accentColor={project.accentColor}
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setLightboxProject(project);
                  }}
                  aria-label={`Expand ${project.title} preview`}
                  className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-[#050505]/90 text-white border border-white/20 flex items-center justify-center hover:bg-[#8B5CF6] transition-colors"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#A1A1AA]">
                    <span className="font-mono-code font-semibold" style={{ color: project.accentColor }}>
                      PROJECT {project.index}
                    </span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <MagneticButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold tracking-wide transition-colors"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>
                  )}
                  {project.githubUrl && (
                    <MagneticButton
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full border border-white/20 hover:border-white text-white text-xs font-bold tracking-wide transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </MagneticButton>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <MagneticButton
                      onClick={() => setLightboxProject(project)}
                      className="px-6 py-3 rounded-full bg-[#A3E635] hover:bg-[#bef264] text-[#050505] text-xs font-bold tracking-wide transition-colors"
                    >
                      <span>Inspect Visual Showcase</span>
                      <Expand className="w-4 h-4" />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Unobstructed 4K Project Inspection */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-[80] bg-[#050505]/95 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-3xl bg-[#111111] text-white border border-white/15 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-[#050505]/90 text-white border border-white/20 flex items-center justify-center hover:bg-[#8B5CF6] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#050505]">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#A1A1AA]">
                  PROJECT {lightboxProject.index} · {lightboxProject.category}
                </p>
                <h4 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {lightboxProject.title}
                </h4>
                <p className="mt-2 text-sm text-[#A1A1AA] max-w-xl">
                  {lightboxProject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {lightboxProject.liveUrl && (
                  <a
                    href={lightboxProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A3E635] text-[#050505] text-xs font-bold whitespace-nowrap"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {lightboxProject.githubUrl && (
                  <a
                    href={lightboxProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
