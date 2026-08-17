import { motion } from "framer-motion";
import { personalInfo } from "../../Data/siteData";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import {
  aboutFadeUp,
  statsContainerVariants,
  statCardVariants,
  profileImageVariants,
} from "../../Animations/siteAnimations";
import { useState } from "react";

function About({ lang = "en" }) {
  const currentYear = new Date().getFullYear();
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0b0b0b] min-h-screen transition-colors duration-1000 ease-in-out pb-2"
      style={{
        paddingTop: "var(--navbar-height)",
      }}
    >
      {/* Background Ambient Glow */}
      <div 
        className="absolute left-[-220px] top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-white/5 blur-[80px] pointer-events-none transform-gpu" 
        aria-hidden="true"
      />

      {/* Section Indicator */}
      <SectionIndicator label={personalInfo.ui.aboutSectionLabel[lang]} number="02" />

      {/* Main Grid Container */}
      <div className="mx-auto grid min-h-[calc(100vh-var(--navbar-height))] max-w-[1400px] grid-cols-1 items-center gap-12 pl-10 sm:pl-20 sm:px-6 pr-6 md:px-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-0">

        {/* Left Side: Content & Stats */}
        <div className="lg:col-span-7">

          {/* Header Name */}
          <motion.div
            variants={aboutFadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-8 lg:mb-10"
          >
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-white" />
              <span className="uppercase tracking-[0.45em] text-xs sm:text-sm text-white/55">
                {personalInfo.firstName[lang]}
              </span>
            </div>

            <p className="mt-4 text-3xl sm:text-4xl xl:text-5xl font-bold tracking-[-0.04em] text-white">
              {personalInfo.lastName[lang]}
            </p>

            <div className="mt-5 h-px w-28 sm:w-36 bg-gradient-to-r from-white/40 to-transparent" />
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            variants={aboutFadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-4xl sm:text-5xl xl:text-7xl font-bold leading-[1.05]"
          >
            {personalInfo.ui.aboutHeadline[lang]}
          </motion.h2>

          {/* Description Paragraph */}
          <motion.p
            variants={aboutFadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 lg:mt-8 max-w-xl text-sm sm:text-base xl:text-lg leading-7 sm:leading-8 text-white/60"
          >
            {personalInfo.aboutDescription[lang]}
          </motion.p>

          {/* Stats Grid */}
          <motion.div
            variants={statsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5"
          >
            {personalInfo.stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={statCardVariants}
                className="group rounded-2xl lg:rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:p-6 transition-transform duration-300 hover:-translate-y-1.5 hover:border-white/25 transform-gpu"
              >
                <h3 className="text-2xl sm:text-3xl xl:text-5xl font-black">
                  {stat.number}
                </h3>
                <p className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-white/45">
                  {stat.label[lang]}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

       {/* Right Side: Profile Card */}
      <div className="lg:col-span-5 flex justify-center py-10 lg:py-0">
        <motion.div
          variants={profileImageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative transform-gpu"
        >
          {/* Ambient Glow */}
          <div 
            className="absolute inset-0 scale-105 rounded-[42px] bg-white/10 blur-[40px] pointer-events-none" 
            aria-hidden="true"
          />

          <div className="group relative h-[420px] w-[300px] sm:h-[480px] sm:w-[350px] lg:h-[560px] lg:w-[420px] overflow-hidden rounded-[28px] sm:rounded-[34px] lg:rounded-[38px] border border-white/10 bg-[#111111] shadow-[0_20px_80px_rgba(0,0,0,.45)]">

            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/60 to-transparent z-20" />

            {/* Corner Accents */}
            <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 pointer-events-none">
              <div className="w-6 sm:w-8 h-px bg-white/35" />
              <div className="w-px h-6 sm:h-8 bg-white/35" />
            </div>
            <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 pointer-events-none">
              <div className="ml-auto w-6 sm:w-8 h-px bg-white/35" />
              <div className="ml-auto w-px h-6 sm:h-8 bg-white/35" />
            </div>
            <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-20 pointer-events-none">
              <div className="w-px h-6 sm:h-8 bg-white/35" />
              <div className="w-6 sm:w-8 h-px bg-white/35" />
            </div>
            <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 pointer-events-none">
              <div className="ml-auto w-px h-6 sm:h-8 bg-white/35" />
              <div className="ml-auto w-6 sm:w-8 h-px bg-white/35" />
            </div>

            {/* Card Header Info */}
            <div className="absolute top-5 left-5 sm:top-6 sm:left-6 lg:top-7 lg:left-7 z-20">
              <p className="text-[10px] sm:text-xs lg:text-base font-semibold tracking-[0.3em] sm:tracking-[0.35em] lg:tracking-[0.45em] uppercase text-white">
                {personalInfo.fullName[lang]}
              </p>
            </div>
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 lg:top-8 lg:right-7 z-20">
              <span className="text-[10px] sm:text-xs lg:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase text-white/75">
                {currentYear}
              </span>
            </div>

            {/* Image */}
            <img
              src="/sameh.webp"
              alt="Profile"
              loading="eager"
              decoding="async"
              onLoad={() => setIsImageLoaded(true)}
              className={`h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 transform-gpu ${
                isImageLoaded ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 pointer-events-none" />

            {/* Bottom Floating Pill */}
            <div className="absolute bottom-5 left-1/2 sm:bottom-6 lg:bottom-8 -translate-x-1/2 z-20 w-[220px] sm:w-[270px] lg:w-[330px] rounded-full border border-white/15 bg-black/75 px-5 py-3 sm:px-6 sm:py-3.5 lg:px-8 lg:py-4 shadow-[0_10px_35px_rgba(0,0,0,.45)] pointer-events-none transform-gpu">
              <div className="text-center leading-tight">
                <p className="text-xs sm:text-sm lg:text-lg tracking-[0.25em] sm:tracking-[0.3em] lg:tracking-[0.35em] font-semibold">
                  {personalInfo.ui.cardPillTitle[lang]}
                </p>
                <p className="text-[8px] sm:text-[10px] lg:text-xs tracking-[0.4em] sm:tracking-[0.5em] lg:tracking-[0.55em] text-white/70 mt-1">
                  {personalInfo.ui.cardPillSubtitle[lang]}
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      </div>
    </section>
  );
}

export default About;