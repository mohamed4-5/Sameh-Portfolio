import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import {
  processHeaderVariants,
  processCardVariants,
  processCtaVariants,
} from "../../Animations/siteAnimations";

const steps = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "UNDERSTANDING THE VISION",
    description:
      "Understand the idea, audience and objective.",
  },
  {
    number: "02",
    title: "SHAPE",
    subtitle: "BUILDING THE PACING",
    description:
      "Build the structure, pacing and visual direction.",
  },
  {
    number: "03",
    title: "CRAFT",
    subtitle: "CRAFTING THE DETAIL",
    description:
      "Editing, motion, sound design and finishing.",
  },
  {
    number: "04",
    title: "REFINE",
    subtitle: "FINAL POLISH",
    description:
      "Review, polish and final delivery.",
  },
];

function Process() {
  const containerRef = useRef(null);

  // ربط السكرول بالكامل بالقسم عشان الخط يطول وينكمش مع حركة النزول والصعود
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 50%"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="relative min-h-screen overflow-hidden bg-[#090909] px-3 sm:px-6 md:px-8 pt-20 sm:pt-28 "
      style={{ paddingTop: "var(--navbar-height)" }}
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.08),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,.04),transparent_45%),linear-gradient(180deg,#090909_0%,#0d0d0d_100%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:100%_70px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(0,0,0,.45)_100%)] pointer-events-none" />

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] md:h-[700px] md:w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[50px] md:blur-[90px] pointer-events-none transform-gpu" />

      {/* Section Indicator */}
      <SectionIndicator label="WORKFLOW" number="05" />

      {/* Animated Section Header */}
      <motion.div
        variants={processHeaderVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 mb-12 sm:mb-20 md:mb-24 text-center will-change-transform transform-gpu"
      >
        <span className="uppercase tracking-[0.25em] sm:tracking-[0.45em] text-xs sm:text-sm text-white/45">
          Workflow
        </span>
        <h2 className="mt-2 sm:mt-4 text-3xl sm:text-4xl md:text-6xl font-bold leading-tight px-2 text-white">
          The Process
        </h2>
      </motion.div>

      {/* Vertical Timeline Container */}
      <div ref={containerRef} className="relative z-10 mx-auto max-w-[1100px] pl-12 sm:pl-16 md:pl-0">

        {/* Central Static Background Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10" />

        {/* Central Animated Glowing Line — بيطول وينكمش بسلاسة تامة حسب السكرول نزولاً وصعوداً */}
        <motion.div
          style={{ scaleY }}
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-white via-white/80 to-white/20 shadow-[0_0_15px_rgba(255,255,255,0.8)] z-10 will-change-transform transform-gpu"
        />

        {/* Vertical Cards Loop */}
        <div className="space-y-6 sm:space-y-10 md:space-y-24 relative pr-6">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={step.number}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Space Holder */}
                <div className="w-full md:w-1/2" />

                {/* Central Point Indicator (تنور وتطفي بسلاسة مع كل اتجاه للسكرول) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.4 }}
                    whileInView={{ scale: 1.3, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0.4 }}
                    viewport={{ once: false, margin: "-20% 0px -35% 0px" }}
                    transition={{ duration: 0.3 }}
                    className="relative h-4 w-4 rounded-full border-2 border-white bg-white will-change-transform transform-gpu"
                  >
                    <span className="absolute inset-0 -m-2 rounded-full bg-white/40 blur-[6px] pointer-events-none" />
                  </motion.div>
                </div>

                {/* Card Container */}
                <motion.div
                  variants={processCardVariants}
                  initial="hidden"
                  whileInView="visible"
                  custom={0.1}
                  viewport={{ once: true, margin: "-50px" }}
                  className="w-full md:w-1/2 px-0 md:px-8 will-change-transform transform-gpu"
                >
                  <div className="group relative min-h-[270px] md:h-[300px] overflow-hidden rounded-[22px] sm:rounded-[28px] border border-white/10 bg-[#101010] p-6 sm:p-8 transition-[border-color,box-shadow] duration-500 hover:border-white/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col justify-between transform-gpu">

                    {/* Giant Background Number */}
                    <span className="pointer-events-none absolute -bottom-4 sm:-bottom-6 -right-2 text-7xl sm:text-8xl md:text-9xl font-black text-white/[0.03] select-none transition-all duration-700 ease-out group-hover:scale-110 group-hover:text-white/[0.08] group-hover:-translate-y-2 transform-gpu">
                      {step.number}
                    </span>

                    {/* Top Content */}
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] sm:tracking-[0.3em] text-white/40 group-hover:text-white/80 transition-colors">
                          Step {step.number}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/20 group-hover:bg-white group-hover:shadow-[0_0_8px_white] transition-all" />
                      </div>

                      <h3 className="mt-4 sm:mt-6 text-xl sm:text-2xl font-bold uppercase tracking-wider text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-white/40">
                        {step.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="relative z-10 text-xs sm:text-sm leading-relaxed text-white/65 group-hover:text-white/90 transition-colors mt-4 md:mt-0">
                      {step.description}
                    </p>

                    {/* Hover Top Glow Line */}
                    <div className="absolute top-0 left-0 h-[2px] w-0 bg-white transition-all duration-500 group-hover:w-full" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Typography CTA Section */}
      <div className="relative z-10 mt-20 sm:mt-28 md:mt-36 text-center flex flex-col items-center pl-12 sm:pl-16 md:pl-0">
        <motion.h2
          variants={processCtaVariants}
          initial="hidden"
          whileInView="visible"
          custom={0}
          viewport={{ once: true, amount: 0.3 }}
          className="text-2xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight text-white max-w-[1000px] leading-tight px-2 will-change-transform transform-gpu"
        >
          Ready to create something unforgettable?
        </motion.h2>

        <motion.a
          variants={processCtaVariants}
          initial="hidden"
          whileInView="visible"
          custom={0.2}
          viewport={{ once: true, amount: 0.3 }}
          href="#contact"
          className="group mt-8 sm:mt-10 inline-flex items-center gap-2 sm:gap-3 text-base sm:text-lg md:text-xl uppercase tracking-[0.25em] sm:tracking-[0.35em] text-white transition-all hover:gap-5 hover:text-white/70 will-change-transform transform-gpu"
        >
          <span>Let's Talk</span>
          <span className="text-xl sm:text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 transform-gpu">↗</span>
        </motion.a>

        {/* Bottom Decorative Underline */}
        <div className="mt-10 sm:mt-12 w-full max-w-[300px] sm:max-w-[500px] h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>

    </section>
  );
}

export default Process;