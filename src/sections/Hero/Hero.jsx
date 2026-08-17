import { motion } from "framer-motion";
import { personalInfo } from "../../Data/siteData";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import {
  heroLeftAnimation,
  heroRightAnimation,
  heroUpAnimation,
} from "../../Animations/siteAnimations";

function Hero({ lang = "en" }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#070707]"
      style={{ paddingTop: "var(--navbar-height)" }}
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Glowing Backdrop */}
      <div className="absolute right-[-180px] md:right-[-220px] xl:right-[-250px] top-1/2 h-[500px] w-[500px] md:h-[700px] md:w-[700px] xl:h-[900px] xl:w-[900px] -translate-y-1/2 rounded-full bg-white/10 blur-[120px] xl:blur-[180px] pointer-events-none transform-gpu" />

      <SectionIndicator
        label={
          personalInfo.ui.heroSectionLabel
            ? personalInfo.ui.heroSectionLabel[lang]
            : "HERO"
        }
        number="01"
      />

      <div className="relative z-10 flex min-h-[calc(100vh-var(--navbar-height))] flex-col items-center justify-center px-2 sm:px-8 text-center overflow-x-hidden">
        {/* Title Group */}
        <div className="relative flex flex-col items-center leading-[0.82] w-full max-w-[100vw]">
          {/* 1. "VIDEO" */}
          <motion.div
            variants={heroLeftAnimation(0.2)}
            initial="hidden"
            animate="visible"
            className="will-change-transform transform-gpu w-full"
          >
            <h1 className="text-[20vw] xs:text-[22vw] sm:text-[120px] md:text-[150px] lg:text-[190px] xl:text-[240px] font-black uppercase tracking-[-0.06em] -translate-x-[6vw] sm:-translate-x-8 lg:-translate-x-16 xl:-translate-x-24">
              VIDEO
            </h1>
          </motion.div>

          {/* 2. "EDITOR" */}
          <motion.div
            variants={heroRightAnimation(0.4)}
            initial="hidden"
            animate="visible"
            className="will-change-transform transform-gpu w-full"
          >
            <h1 className="text-[18.5vw] xs:text-[20.5vw] sm:text-[115px] md:text-[140px] lg:text-[180px] xl:text-[220px] font-black uppercase tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_white] sm:[-webkit-text-stroke:2px_white] translate-x-[6vw] sm:translate-x-8 lg:translate-x-16 xl:translate-x-24 -mt-1 xs:-mt-2 sm:-mt-4 lg:-mt-6 xl:-mt-8">
              EDITOR
            </h1>
          </motion.div>
        </div>

        {/* 3. Description */}
        <motion.div
          variants={heroUpAnimation(0.6)}
          initial="hidden"
          animate="visible"
          className="will-change-transform transform-gpu px-4"
        >
          <p className="mt-8 max-w-[340px] sm:max-w-md lg:max-w-xl text-xs xs:text-sm sm:text-base leading-5 sm:leading-7 text-white/60">
            {personalInfo.heroDescription[lang]}
          </p>
        </motion.div>

        {/* 4. CTA Button */}
        <motion.div
          variants={heroUpAnimation(0.8)}
          initial="hidden"
          animate="visible"
          className="will-change-transform transform-gpu"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#work"
            className="group mt-8 inline-flex items-center gap-3 sm:gap-6 cursor-pointer"
          >
            <span className="flex flex-col gap-2 text-sm sm:text-lg font-medium">
              {personalInfo.ui.viewWork[lang]}
              <div className="self-center h-px w-20 sm:w-24 bg-white transition-all duration-300 group-hover:w-36" />
            </span>
            <span className="transition duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 transform-gpu">
              ↗
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;