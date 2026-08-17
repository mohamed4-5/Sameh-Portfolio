import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "../../Data/siteData";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import {
  offerFadeUp,
  cardsContainerVariants,
  cardItemVariants,
} from "../../Animations/siteAnimations";

// 🎨 1. كائن Lookup للأيقونات
const serviceIcons = {
  // 🎥 أيقونة إنتاج الفيديو (ID: 01 أو 1)
  "1": (className) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v16.5h16.5V3.75H3.75Zm0 5.25h16.5M7.5 3.75l2.25 5.25M13.5 3.75l2.25 5.25" />
    </svg>
  ),
  // 📢 أيقونة التسويق الرقمي (ID: 02 أو 2)
  "2": (className) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.141-.081-.29-.153-.446-.216a9.011 9.011 0 0 0-3.328-.624h-.368A2.25 2.25 0 0 1 4 12.75v-1.5c0-1.243 1.007-2.25 2.25-2.25h.368c1.18 0 2.302-.222 3.328-.624.157-.063.305-.135.446-.216l8.835-5.048C20.208 2.53 21 3.238 21 4.364v15.272c0 1.126-.792 1.834-1.779 1.272l-8.881-5.076ZM4 12.75l.5 6h2.25l1-6" />
    </svg>
  ),
  // 📱 أيقونة محتوى الموبايل/الريلز (ID: 03 أو 3)
  "3": (className) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  // 📊 أيقونة تحليل الأداء (ID: 04 أو 4)
  "4": (className) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V21m0-16.5v3.75m0 0a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m6-6.75V21m0-16.5v1.5m0 0a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m6-3.75V21m0-16.5v6m0 0a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3" />
    </svg>
  ),
  // 📷 الأيقونة الافتراضية
  default: (className) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  )
};

// 🎨 أيقونات البرامج (SVG)
const toolIcons = {
  "Adobe Premiere Pro": (
    <div className="w-9 h-9 rounded-xl bg-[#00005B] flex items-center justify-center font-bold text-[#9999FF] text-xs border border-white/10 shrink-0">
      Pr
    </div>
  ),
  "Adobe After Effects": (
    <div className="w-9 h-9 rounded-xl bg-[#00005B] flex items-center justify-center font-bold text-[#9999FF] text-xs border border-white/10 shrink-0">
      Ae
    </div>
  ),
  "DaVinci Resolve": (
    <div className="w-9 h-9 rounded-xl bg-[#1A1A1A] flex items-center justify-center p-1.5 border border-white/10 shrink-0">
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="7" r="3.5" fill="#FF4B4B" />
        <circle cx="7" cy="16" r="3.5" fill="#3B82F6" />
        <circle cx="17" cy="16" r="3.5" fill="#EAB308" />
      </svg>
    </div>
  ),
  "Adobe Photoshop": (
    <div className="w-9 h-9 rounded-xl bg-[#001E36] flex items-center justify-center font-bold text-[#31A8FF] text-xs border border-white/10 shrink-0">
      Ps
    </div>
  ),
};

function WhatIOffer({ lang = "en" }) {
  const [activeTab, setActiveTab] = useState("services");

  const renderServiceIcon = (id) => {
    const iconStyle = "w-6 h-6 transition-colors duration-500";
    const cleanId = String(id).replace(/^0+/, '');
    const iconRenderer = serviceIcons[cleanId] || serviceIcons.default;
    return iconRenderer(iconStyle);
  };

  return (
    <section
      id="services"
      className="relative min-h-screen overflow-hidden bg-[#090909] md:pb-16"
      style={{ paddingTop: "var(--navbar-height)" }}
    >
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 pointer-events-none transform-gpu" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.08),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,.04),transparent_45%),linear-gradient(180deg,#090909_0%,#0d0d0d_100%)]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:100%_70px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(0,0,0,.45)_100%)]" />
        <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] md:h-[700px] md:w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[60px] md:blur-[90px]" />
      </div>

      {/* Section Indicator */}
      <SectionIndicator label={personalInfo.ui.servicesSectionLabel[lang]} number="03" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1400px] pl-10 pr-4 sm:pl-20 sm:px-6 lg:px-16 py-16 md:py-0">

        {/* Header */}
        <motion.div
          variants={offerFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-white/45">
            {personalInfo.ui.whatIOffer[lang]}
          </p>
          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-6xl font-bold leading-tight px-2">
            {personalInfo.ui.offerHeading[lang]}
          </h2>
        </motion.div>

        {/* Tabs Switcher */}
        <motion.div
          variants={offerFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 sm:mt-14 flex justify-center px-2"
        >
          <div 
            className="flex w-full max-w-md sm:w-auto rounded-full border border-white/10 bg-[#161616] p-1.5 sm:p-2"
            role="tablist"
            aria-label="Service performance tabs"
          >
            {[
              { id: "services", label: personalInfo.ui.tabServices[lang] },
              { id: "expertise", label: personalInfo.ui.tabExpertise[lang] }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tab.id}-panel`}
                id={`${tab.id}-tab`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                className={`relative flex-1 sm:flex-none rounded-full px-4 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.3em] transition-colors duration-300 ${
                  activeTab === tab.id ? "text-black font-semibold" : "text-white/60 hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeOfferTab"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards Container */}
        <div className="mt-12 sm:mt-16 md:mt-20">
          <AnimatePresence mode="wait">
            {activeTab === "services" ? (
              <motion.div
                key="services-tab"
                id="services-panel"
                role="tabpanel"
                aria-labelledby="services-tab"
                variants={cardsContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                exit="exit"
                className="grid gap-6 sm:gap-8 md:grid-cols-2 max-w-5xl mx-auto"
              >
                {personalInfo.services.map((service) => (
                  <motion.div
                    key={service.id}
                    variants={cardItemVariants}
                    className="group relative overflow-hidden rounded-[20px] sm:rounded-[30px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:p-10 transition-[transform,background-color,border-color,box-shadow] duration-500 hover:-translate-y-3 hover:border-white/30 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(255,255,255,.08)] transform-gpu"
                  >
                    <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-[50px] opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />
                    <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-white to-transparent transition-all duration-700 group-hover:w-full" />
                    
                    <span className="absolute right-4 top-1 sm:right-6 sm:top-2 text-[60px] sm:text-[90px] md:text-[120px] font-black text-white/[0.03] transition-all duration-500 group-hover:text-white/[0.08] group-hover:scale-110 select-none transform-gpu">
                      {service.id}
                    </span>

                    <div className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-500 group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-black shadow-lg">
                      {renderServiceIcon(service.id)}
                    </div>

                    <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl font-bold transition-transform duration-500 group-hover:translate-x-1 transform-gpu">
                      {service.title[lang]}
                    </h3>
                    
                    <p className="mt-4 text-sm sm:text-base leading-7 sm:leading-8 text-white/60 transition-colors group-hover:text-white/80">
                      {service.description[lang]}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="expertise-tab"
                id="expertise-panel"
                role="tabpanel"
                aria-labelledby="expertise-tab"
                variants={cardsContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                exit="exit"
                className="flex flex-col md:flex-row justify-center items-stretch gap-6 sm:gap-8 max-w-4xl mx-auto"
              >
                {/* Tools Card */}
                <motion.div
                  variants={cardItemVariants}
                  className="group relative overflow-hidden flex-1 rounded-[20px] sm:rounded-[30px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:p-10 transition-[transform,background-color,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.05] transform-gpu"
                >
                  <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-[50px] opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />
                  <h3 className="mb-6 sm:mb-8 text-xl sm:text-2xl font-bold tracking-wider relative z-10 text-white">
                    {personalInfo.ui.toolsTitle[lang]}
                  </h3>
                  <div className="flex flex-col gap-2 relative z-10">
                    {personalInfo.expertise.software.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-4 py-2.5 group/item transition-colors"
                      >
                        {toolIcons[item] || (
                          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 text-xs shrink-0">
                            #
                          </div>
                        )}
                        <span className="text-sm sm:text-base font-medium text-white/80 group-hover/item:text-white transition-colors">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Expertise Card */}
                <motion.div
                  variants={cardItemVariants}
                  className="group relative overflow-hidden flex-1 rounded-[20px] sm:rounded-[30px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:p-10 transition-[transform,background-color,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.05] transform-gpu"
                >
                  <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-[50px] opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none" />
                  <h3 className="mb-6 sm:mb-8 text-xl sm:text-2xl font-bold tracking-wider relative z-10 text-white">
                    {personalInfo.ui.expertiseTitle[lang]}
                  </h3>
                  <div className="flex flex-col gap-2 relative z-10">
                    {personalInfo.expertise.skills.map((item, index) => (
                      <div
                        key={index}
                        className="py-2.5 group/item"
                      >
                        <span className="text-sm sm:text-base font-medium text-white/80 group-hover/item:text-white transition-colors block">
                          {item[lang]}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

export default WhatIOffer;