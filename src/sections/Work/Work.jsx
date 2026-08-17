import { useState } from "react";
import { motion } from "framer-motion";
import FeaturedCarousel from "../../components/FeaturedCarousel/FeaturedCarousel";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import { workFadeUp } from "../../Animations/siteAnimations";
import { personalInfo } from "../../Data/siteData";

function Work({ lang = "en" }) {
  // حالة عشان نعرف هل أنيميشن الدخول خلص ولا لأ
  const [isAnimationDone, setIsAnimationDone] = useState(false);

  return (
    <section
      id="work"
      className="relative min-h-screen overflow-hidden bg-[#080808]"
      style={{ paddingTop: "var(--navbar-height)" }}
    >
      {/* Ambient Background Glow & Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.05),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,.03),transparent_45%)] pointer-events-none" />

      {/* Ambient Glow optimized */}
      <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[70px] md:blur-[100px] pointer-events-none transform-gpu" />

      {/* Section Indicator */}
      <SectionIndicator label={personalInfo.ui.workSectionLabel[lang]} number="04" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-[1500px] pl-10 pr-4 sm:pl-20 sm:px-6 lg:px-16 ">

        {/* Header Animation */}
        <motion.div
          variants={workFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center will-change-transform transform-gpu"
        >
          <p className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-white/45">
            {personalInfo.ui.selectedWorkTag[lang]}
          </p>

          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-6xl font-bold leading-tight px-2">
            {personalInfo.ui.workHeading[lang]}
          </h2>
        </motion.div>

        {/* Carousel Container Animation with Complete Callback */}
        <motion.div
          variants={workFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          onAnimationComplete={() => setIsAnimationDone(true)}
          className="will-change-transform transform-gpu"
        >
          {/* بنبعث الـ flag ده للكاروسيل عشان يبدأ الحركة بس لما الدخول يكتمل تماماً */}
          <FeaturedCarousel startAction={isAnimationDone} lang={lang} />
        </motion.div>

      </div>
    </section>
  );
}

export default Work;