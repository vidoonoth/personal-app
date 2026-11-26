import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Github,
  ExternalLink,
  X,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CornerCrosshairs, AmbientGlow, IsometricCube } from "./TechShapes";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: "malware-detection",
    title: "Malware Detection Dashboard",
    description:
      "A monitoring dashboard for network traffic classification and suspicious IP analysis with machine learning pipelines.",
    details:
      "A web-based dashboard for visualizing normal and malware traffic, tracking suspicious IP addresses, reviewing activity logs, and mapping IP locations. The project supports operational monitoring with summary metrics, charts, detailed tables, and geolocation views.",
    thumbnail:
      "/projects/deteksi-malware-menggunakan-self-supervised-contrastive-learning/thumbnail.png",
    images: [
      "/projects/deteksi-malware-menggunakan-self-supervised-contrastive-learning/1.png",
      "/projects/deteksi-malware-menggunakan-self-supervised-contrastive-learning/2.png",
      "/projects/deteksi-malware-menggunakan-self-supervised-contrastive-learning/3.png",
    ],
    tags: ["Laravel", "Machine Learning", "Network Security", "Dashboard"],
    githubUrl: "https://github.com/vidoonoth",
    demoUrl: null,
  },
  {
    id: "book-proposal",
    title: "Book Title Proposal System",
    description:
      "A library website for submitting book title recommendations to Perpustakaan Indramayu with administrative flow.",
    details:
      "A public-facing library website that introduces Perpustakaan Indramayu, highlights recommended books, provides a proposal flow for new book titles, and presents location and contact information in a clean landing-page structure.",
    thumbnail: "/projects/pengusulan-judul-buku/thumbnail.png",
    images: [
      "/projects/pengusulan-judul-buku/web.png",
      "/projects/pengusulan-judul-buku/mobile.png",
      "/projects/pengusulan-judul-buku/mobile2.png",
      "/projects/pengusulan-judul-buku/mobile3.png",
    ],
    tags: ["Laravel", "Blade", "Bootstrap", "Library System"],
    githubUrl: "https://github.com/vidoonoth",
    demoUrl: null,
  },
  {
    id: "votise-store",
    title: "Votise E-Commerce Concept",
    description:
      "A modern footwear storefront interface for browsing products, categories, and customer testimonials.",
    details:
      "A clean e-commerce homepage concept for shoes, featuring product discovery, popular categories, service highlights, testimonials, and a straightforward shopping interface.",
    thumbnail: "/projects/votise/thumbnail.png",
    images: ["/projects/votise/1.png"],
    tags: ["React", "Tailwind CSS", "E-commerce", "UI Design"],
    githubUrl: "https://github.com/vidoonoth",
    demoUrl: null,
  },
];

const HorizontalProjects = () => {
  const containerRef = useRef(null);
  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardRefs = useRef([]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setActiveImageIndex(0);
  };

  const showPreviousImage = () => {
    if (!selectedProject) return;
    setActiveImageIndex((currentIndex) =>
      currentIndex === 0 ? selectedProject.images.length - 1 : currentIndex - 1
    );
  };

  const showNextImage = () => {
    if (!selectedProject) return;
    setActiveImageIndex((currentIndex) =>
      currentIndex === selectedProject.images.length - 1 ? 0 : currentIndex + 1
    );
  };

  // Keyboard shortcut listener for modal navigation
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
      else if (event.key === "ArrowLeft") showPreviousImage();
      else if (event.key === "ArrowRight") showNextImage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Desktop & Tablet (>= 768px): Horizontal scroll pinning
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          if (!track) return;

          // Function-based calculation so resize recalculates correctly
          const getScrollDistance = () =>
            track.scrollWidth - window.innerWidth + 120;

          const tween = gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
          });

          ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: pinWrapRef.current,
            animation: tween,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Fill bottom progress bar
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }

              // Highlight card closest to viewport center
              const viewportCenter = window.innerWidth / 2;
              cardRefs.current.filter(Boolean).forEach((card) => {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;
                const distance = Math.abs(viewportCenter - cardCenter);
                const isCenter = distance < rect.width * 0.45;

                if (isCenter) {
                  card.classList.add(
                    "border-cyan-500/50",
                    "shadow-[0_0_35px_rgba(34,211,238,0.18)]",
                    "scale-[1.02]"
                  );
                  card.classList.remove("border-slate-800/80");
                } else {
                  card.classList.remove(
                    "border-cyan-500/50",
                    "shadow-[0_0_35px_rgba(34,211,238,0.18)]",
                    "scale-[1.02]"
                  );
                  card.classList.add("border-slate-800/80");
                }
              });
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative bg-secondary overflow-hidden"
    >
      {/* Ambient background lighting */}
      <AmbientGlow color="cyan" position="top-left" />
      <AmbientGlow color="blue" position="bottom-right" />

      {/* Floating 3D Geometric wireframe */}
      <div className="absolute top-12 right-12 z-0 pointer-events-none opacity-40">
        <IsometricCube size={95} />
      </div>

      {/* ACCESSIBILITY / REDUCED-MOTION STATIC GRID VIEW */}
      {prefersReducedMotion ? (
        <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto relative z-10 text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 mb-2 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            PORTFOLIO SHOWCASE
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2">
            Featured Projects
          </h2>
          <p className="text-base text-slate-300 mb-10 max-w-2xl">
            Selected projects from my full-stack development work.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-950 mb-4">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} thumbnail`}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded px-2.5 py-1 text-xs font-mono bg-blue-950/60 border border-blue-800/40 text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer"
                  >
                    View Details →
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white"
                      aria-label="GitHub link"
                    >
                      <Github size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* DESKTOP PINNED HORIZONTAL WRAPPER (>= 768px) */}
          <div
            ref={pinWrapRef}
            className="hidden md:flex min-h-screen w-full flex-col justify-between py-12 lg:py-16 relative z-10 overflow-hidden"
          >
            {/* Section Header */}
            <div className="container mx-auto px-6 lg:px-16 max-w-7xl text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 mb-2 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                PORTFOLIO SHOWCASE
              </span>

              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                    Featured Projects
                  </h2>
                  <p className="mt-1 text-base text-slate-300">
                    Selected projects from my full-stack development work. Scroll to
                    explore sideways.
                  </p>
                </div>
                <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="animate-pulse text-cyan-400">◄ SCROLL ►</span>
                </div>
              </div>
            </div>

            {/* Horizontal Card Track */}
            <div className="w-full my-auto overflow-visible py-4">
              <div
                ref={trackRef}
                className="flex items-stretch gap-8 px-6 lg:px-16 w-max will-change-transform"
              >
                {projectsData.map((project, idx) => (
                  <article
                    key={project.id}
                    ref={(el) => (cardRefs.current[idx] = el)}
                    className="w-[420px] lg:w-[480px] xl:w-[520px] shrink-0 rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-xl backdrop-blur-md transition-all duration-300 relative group flex flex-col justify-between"
                  >
                    {/* Tech corner crosshairs */}
                    <CornerCrosshairs />

                    <div>
                      {/* Thumbnail with overlay view button */}
                      <div className="relative h-56 w-full overflow-hidden rounded-xl bg-slate-950 mb-5">
                        <img
                          src={project.thumbnail}
                          alt={`${project.title} thumbnail`}
                          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          width={520}
                          height={280}
                        />
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="absolute inset-0 flex items-center justify-center bg-slate-950/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-[2px] cursor-pointer"
                          aria-label={`View details for ${project.title}`}
                        >
                          <span className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/40 hover:bg-blue-500 transition-colors">
                            <Eye size={17} />
                            View Details
                          </span>
                        </button>
                      </div>

                      {/* Project Title & Description */}
                      <div className="text-left">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-white tracking-tight">
                            {project.title}
                          </h3>
                          <span className="text-xs font-mono text-cyan-400 font-semibold shrink-0">
                            0{idx + 1}
                          </span>
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed mb-4 line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tag badges */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-blue-800/40 bg-blue-950/60 px-2.5 py-1 text-xs font-mono font-medium text-blue-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Action Buttons */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3 text-left">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-xs font-semibold text-cyan-200 hover:text-white transition-all cursor-pointer"
                      >
                        <Eye size={14} />
                        <span>Project Details</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
                            aria-label={`GitHub source code for ${project.title}`}
                          >
                            <Github size={16} />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
                            aria-label={`Live demo for ${project.title}`}
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}

                {/* Ending CTA Card */}
                <article className="w-[340px] lg:w-[380px] shrink-0 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-8 flex flex-col justify-center items-center text-center backdrop-blur-sm relative">
                  <CornerCrosshairs />
                  <div className="h-14 w-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-300 mb-4 shadow-lg shadow-cyan-500/10">
                    <Sparkles size={26} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">More Works</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    Explore more full-stack web and open-source repositories on my
                    GitHub profile.
                  </p>
                  <a
                    href="https://github.com/vidoonoth"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-950 font-semibold text-sm hover:bg-cyan-300 transition-colors shadow-lg"
                  >
                    <Github size={16} />
                    <span>Visit GitHub</span>
                  </a>
                </article>
              </div>
            </div>

            {/* Bottom Horizontal Progress Bar */}
            <div className="container mx-auto px-6 lg:px-16 max-w-7xl text-left">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>PROJECT GALLERY</span>
                <span className="text-cyan-400">SIDEWAYS HORIZONTAL SCROLL</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden relative">
                <div
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 origin-left shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          </div>

          {/* MOBILE RESPONSIVE SWIPE CAROUSEL (< 768px) */}
          <div className="md:hidden py-16 px-6 max-w-xl mx-auto relative z-10 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 mb-2 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              PORTFOLIO SHOWCASE
            </span>

            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
              Featured Projects
            </h2>
            <p className="text-base text-slate-300 mb-6">
              Swipe horizontally to browse through selected projects.
            </p>

            {/* Native Touch-friendly Scroll-Snap Carousel */}
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 -mx-6 px-6 no-scrollbar">
              {projectsData.map((project, idx) => (
                <article
                  key={project.id}
                  className="w-[85vw] max-w-[340px] shrink-0 snap-center rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-xl backdrop-blur-sm relative flex flex-col justify-between"
                >
                  <CornerCrosshairs />

                  <div>
                    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-slate-950 mb-4">
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} thumbnail`}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-xs font-semibold text-white shadow-md cursor-pointer"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-white">{project.title}</h3>
                      <span className="text-xs font-mono text-cyan-400">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded px-2 py-0.5 text-[11px] font-mono bg-blue-950/60 border border-blue-800/40 text-blue-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="text-xs font-semibold text-cyan-300 hover:text-white cursor-pointer"
                    >
                      Full Details →
                    </button>
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded bg-slate-800 text-slate-300"
                          aria-label="GitHub link"
                        >
                          <Github size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </>
      )}

      {/* FULL SCREENSHOT MODAL (Preserved from original implementation) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 px-4 py-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/80 border border-white/10 text-white transition hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <div className="grid lg:grid-cols-[1.45fr_0.75fr]">
                <div className="bg-slate-950 p-4 sm:p-6 text-left">
                  <div className="max-h-[62vh] overflow-auto rounded-lg bg-slate-950 lg:max-h-[72vh]">
                    <img
                      src={selectedProject.images[activeImageIndex]}
                      alt={`${selectedProject.title} full preview`}
                      className="w-full object-contain"
                    />
                  </div>

                  {selectedProject.images.length > 1 && (
                    <div className="relative mt-4">
                      {activeImageIndex > 0 && (
                        <button
                          type="button"
                          onClick={showPreviousImage}
                          className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-950 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer"
                          aria-label="Previous photo"
                        >
                          <ChevronLeft size={22} />
                        </button>
                      )}

                      {activeImageIndex < selectedProject.images.length - 1 && (
                        <button
                          type="button"
                          onClick={showNextImage}
                          className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-950 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer"
                          aria-label="Next photo"
                        >
                          <ChevronRight size={22} />
                        </button>
                      )}
                    </div>
                  )}

                  {selectedProject.images.length > 1 && (
                    <div className="mt-4 grid grid-cols-4 gap-3">
                      {selectedProject.images.map((image, index) => (
                        <button
                          type="button"
                          key={image}
                          onClick={() => setActiveImageIndex(index)}
                          className={`relative aspect-video overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                            activeImageIndex === index
                              ? "border-blue-400"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                          aria-label={`View photo ${index + 1}`}
                        >
                          <img
                            src={image}
                            alt=""
                            className="h-full w-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8 text-left">
                  <p className="mb-3 text-sm font-semibold uppercase text-blue-400">
                    Project Detail
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mb-4 text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mb-5 text-base leading-7 text-slate-300">
                    {selectedProject.details}
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-blue-800/40 bg-blue-950/60 px-2.5 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-slate-400">
                    Tall screenshots can be scrolled inside the preview panel.
                    Select a thumbnail or use the arrow buttons to browse more
                    project photos.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HorizontalProjects;
