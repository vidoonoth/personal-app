import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrbitShape, IsometricCube } from "./TechShapes";

gsap.registerPlugin(ScrollTrigger);

const HeroParallax = () => {
  const containerRef = useRef(null);
  const bgGlowRef = useRef(null);
  const cube1Ref = useRef(null);
  const cube2Ref = useRef(null);
  const orbitRef = useRef(null);
  const photoRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet (>= 768px): Full multi-layered parallax with scrub
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });

          // Layer 0: Background core radial glow (subtle slow movement 0.2x)
          if (bgGlowRef.current) {
            tl.to(
              bgGlowRef.current,
              { yPercent: 20, scale: 1.08, ease: "none" },
              0
            );
          }

          // Layer 1: Floating 3D Geometric Illustrations (0.5x speed with rotational drift)
          if (cube1Ref.current) {
            tl.to(
              cube1Ref.current,
              { yPercent: -50, rotate: 18, ease: "none" },
              0
            );
          }
          if (cube2Ref.current) {
            tl.to(
              cube2Ref.current,
              { yPercent: -35, rotate: -22, ease: "none" },
              0
            );
          }

          // Layer 2: Rotating Cybernetic Tech Orbit (0.4x speed)
          if (orbitRef.current) {
            tl.to(
              orbitRef.current,
              { yPercent: -30, scale: 0.95, ease: "none" },
              0
            );
          }

          // Layer 3: Portrait cutout Alfin (0.25x speed, stays anchored near bottom)
          if (photoRef.current) {
            tl.to(
              photoRef.current,
              { yPercent: -15, scale: 0.98, ease: "none" },
              0
            );
          }

          // Layer 4: Text columns (0.8x speed, gently lifts upwards and fades out on scroll)
          if (leftColRef.current) {
            tl.to(
              leftColRef.current,
              { yPercent: -45, opacity: 0, ease: "power1.out" },
              0
            );
          }
          if (rightColRef.current) {
            tl.to(
              rightColRef.current,
              { yPercent: -45, opacity: 0, ease: "power1.out" },
              0
            );
          }
        }
      );

      // Mobile (< 768px): Light parallax on background & shapes only, texts stay readable
      mm.add(
        "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          if (bgGlowRef.current) {
            tl.to(bgGlowRef.current, { yPercent: 12, ease: "none" }, 0);
          }
          if (cube1Ref.current) {
            tl.to(cube1Ref.current, { yPercent: -25, ease: "none" }, 0);
          }
        }
      );

      // Cleanup managed automatically by useGSAP
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-end overflow-hidden bg-[#030712] px-6 pt-16 lg:px-12 lg:pt-20 xl:px-16 pb-0"
    >
      {/* Dynamic Deep Blue & Black Gradient Atmosphere */}
      {/* 1. Base Dark Midnight Tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#040d21] to-[#020617] pointer-events-none" />

      {/* Floating 3D Geometric Illustrations (Layer 1 Parallax) */}
      <div
        ref={cube1Ref}
        className="absolute top-24 right-8 lg:right-24 z-0 pointer-events-none opacity-60 will-change-transform"
      >
        <IsometricCube size={100} />
      </div>
      <div
        ref={cube2Ref}
        className="absolute bottom-28 left-6 lg:left-16 z-0 pointer-events-none opacity-40 will-change-transform"
      >
        <IsometricCube size={70} />
      </div>

      {/* 2. Core Radial Glow directly behind Alfin's silhouette (Layer 0 Parallax) */}
      <div
        ref={bgGlowRef}
        className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[750px] sm:h-[750px] lg:w-[950px] lg:h-[950px] rounded-full pointer-events-none blur-3xl opacity-90 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(29, 78, 216, 0.38) 0%, rgba(30, 58, 138, 0.28) 35%, rgba(15, 23, 42, 0.45) 60%, transparent 80%)",
        }}
      />

      {/* 3. Subtle Inner Spotlight behind the head */}
      <div
        className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full pointer-events-none blur-2xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.15) 60%, transparent 100%)",
        }}
      />

      {/* 4. Ambient Vignette Lighting */}
      <div className="absolute -top-24 -left-20 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />

      {/* 5. Subtle Technical Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #93c5fd 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* 6. Deep bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none z-0" />

      {/* Content Grid */}
      <div className="container relative z-10 mx-auto max-w-7xl h-full flex flex-col justify-end">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-4 xl:gap-8">
          {/* LEFT COLUMN: Punchy Bold Typography (Layer 4 Parallax) */}
          <div
            ref={leftColRef}
            className="flex flex-col justify-center lg:self-center lg:col-span-4 text-left z-20 pb-8 lg:pb-16 will-change-transform"
          >
            {/* Live Availability Status */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-xs font-mono text-cyan-300 backdrop-blur-md mb-4 w-fit shadow-[0_0_15px_rgba(6,182,212,0.15)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>AVAILABLE FOR WORK</span>
            </motion.div>

            {/* Top Greeting */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-blue-300 font-medium text-lg sm:text-xl lg:text-2xl tracking-tight mb-2"
            >
              Hey, I'm a
            </motion.p>

            {/* Massive Bold Title */}
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[66px] xl:text-[80px] font-black text-white tracking-tighter leading-[0.9] uppercase"
            >
              Software
              <br />
              <span className="text-white bg-clip-text">Developer</span>
            </motion.h1>
          </div>

          {/* CENTER COLUMN: Portrait Cutout with Rotating Cybernetic Orbit (Layer 2 & 3 Parallax) */}
          <div
            ref={photoRef}
            className="relative flex items-end justify-center lg:col-span-4 z-10 self-end leading-none will-change-transform"
          >
            {/* Cybernetic rotating tech orbit directly centered behind head/torso (Layer 2) */}
            <div
              ref={orbitRef}
              className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none opacity-50 will-change-transform"
            >
              <OrbitShape className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]" />
            </div>

            {/* Ambient Backlight Halo directly centered on head/torso */}
            <div className="absolute inset-0 -top-6 mx-auto w-[90%] h-[90%] rounded-full bg-blue-600/15 blur-3xl -z-10 pointer-events-none" />

            <div className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[450px] lg:max-w-[500px] leading-none">
              <img
                src="/alfin2.png"
                alt="Muhammad Alfin Tsabit - Software Developer"
                className="w-full h-auto object-contain object-bottom block align-bottom select-none transition-transform duration-500 hover:scale-[1.02]"
                loading="eager"
                decoding="async"
                width={500}
                height={550}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Statement, Bio & CTAs (Layer 4 Parallax) */}
          <div
            ref={rightColRef}
            className="flex flex-col justify-center lg:self-center lg:col-span-4 z-20 space-y-6 text-left pb-10 lg:pb-16 will-change-transform"
          >
            {/* Name */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] font-bold text-white tracking-tight leading-snug">
                Muhammad Alfin Tsabit
              </h2>
            </motion.div>

            {/* Description & Bio */}
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal"
            >
              Fresh graduate in Informatics Engineering with practical
              experience in full-stack web development using JavaScript, Python,
              and PHP. Focused on delivering clean architecture, high
              performance, and seamless user experiences.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-blue-900 hover:text-white bg-white hover:bg-blue-500 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Tech Stack Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2"
            >
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2.5">
                Core Technologies
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {["JavaScript", "Python", "PHP"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg font-medium text-blue-200 bg-blue-950/60 border border-blue-800/40 backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroParallax;
