import { useRef, useState } from "react";
import {
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  FolderGit2,
  ShieldAlert,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CornerCrosshairs, AmbientGlow, IsometricCube } from "./TechShapes";
import useReducedMotion from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const stagesData = [
  {
    id: 1,
    tag: "INTERNSHIP",
    title: "Full-stack Web Developer",
    organization: "CV. Creative Gama Studio",
    location: "Yogyakarta",
    period: "2025",
    icon: BriefcaseBusiness,
    accentColor: "blue",
    description:
      "Core internship role focused on client requirement analysis, full-stack architecture design, implementation, and system reliability.",
    tasks: [
      "Designed system architecture based on client requirements.",
      "Analyzed user needs and translated them into system flows and feature scope.",
      "Implemented and built client websites with PHP and Laravel.",
      "Investigated bugs, fixed issues, and maintained client websites.",
    ],
    stack: ["PHP", "Laravel", "MySQL", "Bootstrap"],
  },
  {
    id: 2,
    tag: "PROJECT EXPERIENCE",
    title: "Book Title Proposal System",
    organization: "Perpustakaan Indramayu",
    location: "Indramayu",
    period: "2023 - 2024",
    icon: FolderGit2,
    accentColor: "cyan",
    description:
      "Built a web-based public platform that allows library visitors to propose book titles that are not yet available in the library collection.",
    tasks: [
      "Designed public book proposal workflow for library patrons.",
      "Developed administrative verification and status tracking dashboard.",
      "Ensured responsive user experience across desktop and mobile devices.",
    ],
    stack: ["PHP", "Laravel", "Blade", "Bootstrap"],
  },
  {
    id: 3,
    tag: "PROJECT EXPERIENCE",
    title: "Malware Detection System",
    organization: "Network Security Research",
    location: "Politeknik Negeri Indramayu",
    period: "2026",
    icon: ShieldAlert,
    accentColor: "indigo",
    description:
      "Developed a malware detection system with a dashboard for visualizing normal and malware traffic data using Self-Supervised Contrastive Learning.",
    tasks: [
      "Built interactive monitoring dashboard for network traffic classification.",
      "Integrated machine learning inference pipeline with web dashboard.",
      "Created geolocation visualization and suspicious IP inspection tables.",
    ],
    stack: ["Python", "Laravel", "Machine Learning", "Dashboard"],
  },
];

const PinnedExperience = () => {
  const containerRef = useRef(null);
  const pinSectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const stageCardRefs = useRef([]);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Desktop & Tablet (>= 768px): Pinned Section with sequential stages timeline
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = stageCardRefs.current.filter(Boolean);
          if (cards.length === 0) return;

          // Initial setup: Card 0 visible, subsequent cards hidden below
          gsap.set(cards[0], { opacity: 1, yPercent: 0, scale: 1 });
          cards.slice(1).forEach((card) => {
            gsap.set(card, { opacity: 0, yPercent: 20, scale: 0.96 });
          });

          // Master ScrollTrigger timeline for pinning
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              pin: pinSectionRef.current,
              start: "top top",
              end: "+=300%",
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                if (p < 0.33) setActiveStage(0);
                else if (p < 0.67) setActiveStage(1);
                else setActiveStage(2);

                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, { scaleY: p });
                }
              },
            },
          });

          // Stage 1 -> Stage 2 transition
          tl.to(
            cards[0],
            { opacity: 0, yPercent: -15, scale: 0.96, ease: "power2.inOut", duration: 1 },
            1
          ).to(
            cards[1],
            { opacity: 1, yPercent: 0, scale: 1, ease: "power2.out", duration: 1 },
            1.2
          );

          // Stage 2 -> Stage 3 transition
          tl.to(
            cards[1],
            { opacity: 0, yPercent: -15, scale: 0.96, ease: "power2.inOut", duration: 1 },
            2.5
          ).to(
            cards[2],
            { opacity: 1, yPercent: 0, scale: 1, ease: "power2.out", duration: 1 },
            2.7
          );

          // Hold last stage briefly before releasing pin
          tl.to({}, { duration: 0.5 });
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative bg-secondary overflow-hidden"
    >
      {/* Ambient background lighting */}
      <AmbientGlow color="indigo" position="top-right" />
      <AmbientGlow color="cyan" position="bottom-left" />

      {/* Floating 3D Geometric wireframe */}
      <div className="absolute bottom-12 right-8 lg:right-20 z-0 pointer-events-none opacity-40">
        <IsometricCube size={85} />
      </div>

      {/* ACCESSIBILITY / REDUCED-MOTION STATIC VIEW */}
      {prefersReducedMotion ? (
        <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto relative z-10 text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 mb-3 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            TRACK RECORD & ROLES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Experience
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-12 max-w-2xl">
            Internship and project experience in full-stack web development,
            system design, implementation, and maintenance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stagesData.map((stage) => {
              const Icon = stage.icon;
              return (
                <article
                  key={stage.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-300 mb-3">
                      <span>{stage.tag}</span>
                      <span className="text-slate-400">{stage.period}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 rounded-lg bg-blue-500/15 text-cyan-300">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg">{stage.title}</h3>
                        <p className="text-xs text-slate-400">{stage.organization}</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">{stage.description}</p>
                    <ul className="space-y-1.5 text-xs text-slate-300 mb-4">
                      {stage.tasks.map((task, tIdx) => (
                        <li key={tIdx} className="flex gap-2">
                          <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
                    {stage.stack.map((item) => (
                      <span key={item} className="px-2 py-0.5 rounded text-xs font-mono bg-blue-950/60 border border-blue-800/40 text-blue-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {/* DESKTOP PINNED WRAPPER (>= 768px) */}
          <div
            ref={pinSectionRef}
            className="hidden md:flex min-h-screen w-full flex-col justify-center py-16 px-6 lg:px-16 max-w-7xl mx-auto relative z-10"
          >
            <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* LEFT: Pinned Story Header & Interactive Progress */}
              <div className="col-span-5 text-left space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  TRACK RECORD & ROLES
                </span>

                <div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                    Experience
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                    Internship and project experience in full-stack web development,
                    system design, implementation, and maintenance.
                  </p>
                </div>

                {/* Interactive Timeline Progress Indicator */}
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">
                      Active Milestone
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      0{activeStage + 1} / 03
                    </span>
                  </div>

                  {/* Step indicator items with connected progress bar */}
                  <div className="relative pl-6 space-y-5">
                    {/* Background vertical rail */}
                    <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-slate-800" />
                    {/* Animated glowing vertical progress bar */}
                    <div
                      ref={progressBarRef}
                      className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-indigo-500 origin-top shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                      style={{ transform: "scaleY(0)" }}
                    />

                    {stagesData.map((stage, idx) => {
                      const isActive = activeStage === idx;
                      const isPassed = activeStage >= idx;

                      return (
                        <div
                          key={stage.id}
                          className={`relative flex items-center gap-3 transition-colors duration-300 ${
                            isActive
                              ? "text-white"
                              : isPassed
                              ? "text-slate-300"
                              : "text-slate-500"
                          }`}
                        >
                          {/* Node point */}
                          <span
                            className={`absolute -left-6 flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 ${
                              isActive
                                ? "border-cyan-400 bg-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.9)] scale-110"
                                : isPassed
                                ? "border-blue-500 bg-blue-600/30"
                                : "border-slate-700 bg-slate-900"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                                isActive
                                  ? "bg-cyan-300 animate-pulse"
                                  : isPassed
                                  ? "bg-blue-400"
                                  : "bg-slate-700"
                              }`}
                            />
                          </span>

                          <div className="text-left">
                            <p
                              className={`text-xs font-mono font-medium ${
                                isActive ? "text-cyan-300" : "text-slate-400"
                              }`}
                            >
                              {stage.period}
                            </p>
                            <p className="text-sm font-semibold truncate max-w-[280px]">
                              {stage.organization}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT: Stacked Dynamic Cards with Scrubbed Transitions */}
              <div className="col-span-7 relative h-[480px] flex items-center justify-center">
                {stagesData.map((stage, idx) => {
                  const Icon = stage.icon;

                  return (
                    <div
                      key={stage.id}
                      ref={(el) => (stageCardRefs.current[idx] = el)}
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/80 p-7 lg:p-8 shadow-2xl backdrop-blur-md will-change-transform"
                    >
                      {/* Tech corner crosshairs */}
                      <CornerCrosshairs />

                      <div>
                        {/* Top Meta info */}
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold tracking-wider bg-blue-500/10 border border-blue-500/25 text-cyan-300">
                            <Sparkles size={13} className="text-cyan-400" />
                            {stage.tag}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60">
                            <Calendar size={13} className="text-blue-400" />
                            {stage.period}
                          </span>
                        </div>

                        {/* Role & Company */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-500/30 text-cyan-300 shadow-md shadow-blue-500/10">
                            <Icon size={24} />
                          </div>
                          <div className="text-left">
                            <h3 className="text-2xl font-bold text-white tracking-tight">
                              {stage.title}
                            </h3>
                            <p className="text-base font-semibold text-cyan-200/90 mt-0.5">
                              {stage.organization}
                            </p>
                            <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                              <MapPin size={13} className="text-blue-400" />
                              {stage.location}
                            </p>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-left mb-4">
                          {stage.description}
                        </p>

                        {/* Tasks list */}
                        <ul className="space-y-2 text-left mb-5">
                          {stage.tasks.map((task, tIdx) => (
                            <li
                              key={tIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                            >
                              <CheckCircle2
                                size={16}
                                className="mt-0.5 shrink-0 text-cyan-400"
                              />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech stack badge footer */}
                      <div className="pt-4 border-t border-slate-800/80 text-left">
                        <p className="text-xs uppercase font-mono text-slate-400 mb-2">
                          Tech Stack
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {stage.stack.map((item) => (
                            <span
                              key={item}
                              className="px-2.5 py-1 rounded-md text-xs font-mono font-medium text-blue-200 bg-blue-950/60 border border-blue-800/40"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MOBILE RESPONSIVE UNPINNED FLOW (< 768px) */}
          <div className="md:hidden py-16 px-6 max-w-xl mx-auto relative z-10 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-cyan-300 mb-3 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              TRACK RECORD & ROLES
            </span>

            <h2 className="text-3xl font-bold text-white tracking-tight mb-3">
              Experience
            </h2>
            <p className="text-base text-slate-300 mb-8 leading-relaxed">
              Internship and project experience in full-stack web development,
              system design, implementation, and maintenance.
            </p>

            <div className="space-y-6">
              {stagesData.map((stage) => {
                const Icon = stage.icon;

                return (
                  <article
                    key={stage.id}
                    className="relative rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-xl backdrop-blur-sm"
                  >
                    <CornerCrosshairs />

                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-blue-500/15 text-cyan-300 border border-blue-500/25">
                        {stage.tag}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {stage.period}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 text-cyan-300">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {stage.title}
                        </h3>
                        <p className="text-sm font-semibold text-slate-300">
                          {stage.organization}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {stage.location}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                      {stage.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {stage.tasks.map((task, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-cyan-400"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                      {stage.stack.map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 rounded text-xs font-mono text-blue-200 bg-blue-950/60 border border-blue-800/40"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default PinnedExperience;
