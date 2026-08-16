import { useRef, useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

import works from "../../Data/works.json";
import {
  workFilterVariants,
  modalBackdropVariants,
  modalContentVariants,
} from "../../Animations/siteAnimations";

function FeaturedCarousel() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [mounted, setMounted] = useState(false);

  const cursorRef = useRef(null);

  // 1. إعداد Embla المعتمد على الخصائص الأصلية المستقرة
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, dragFree: true },
    [
      AutoScroll({
        speed: 0.3, // 👈 سرعة هادئة وسلسة
        stopOnInteraction: false, // 👈 استئناف الحركة فوراً عند انتهاء السحب
        stopOnMouseEnter: true, // 👈 توقف لحظي ونظيف بمجرد دخول الماوس
        playOnInit: true,
      }),
    ]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  // 2. ⚡ Custom Cursor (PLAY)
  useEffect(() => {
    let animationFrameId;
    let mouseX = -100;
    let mouseY = -100;

    const handleMouseMove = (e) => {
      mouseX = e.clientX - 40;
      mouseY = e.clientY - 40;
    };

    const updateCursor = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${
          isHoveringCard && !selectedVideo ? 1 : 0
        })`;
        cursorRef.current.style.opacity = isHoveringCard && !selectedVideo ? 1 : 0;
      }
      animationFrameId = requestAnimationFrame(updateCursor);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animationFrameId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHoveringCard, selectedVideo]);

  // 3. ⌨️ زر ESC لإغلاق المودال
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedVideo(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(works.map((item) => item.category))],
    []
  );

  const filteredWorks = useMemo(() => {
    if (activeCategory === "All") return works;
    return works.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [activeCategory, emblaApi]);

  useEffect(() => {
    if (selectedVideo) {
      document.body.classList.remove("hide-global-cursor");
      setIsHoveringCard(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.body.classList.remove("hide-global-cursor");
    };
  }, [selectedVideo]);

  const handleMouseEnter = () => {
    if (!selectedVideo && window.matchMedia("(hover: hover)").matches) {
      document.body.classList.add("hide-global-cursor");
      setIsHoveringCard(true);
    }
  };

  const handleMouseLeave = () => {
    document.body.classList.remove("hide-global-cursor");
    setIsHoveringCard(false);
  };

  return (
    <section className="relative pt-16 sm:pt-28 pb-10 sm:pb-16 max-w-[1700px] mx-auto overflow-hidden">
      {/* Categories Filter */}
      <motion.div
        variants={workFilterVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-6 sm:mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 z-20 relative px-4"
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`
              relative rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] transition-colors duration-300 cursor-pointer
              ${
                activeCategory === category
                  ? "text-black font-semibold"
                  : "border border-white/10 bg-white/5 text-white/65 hover:border-white/20 hover:bg-white/10 hover:text-white"
              }
            `}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeCarouselCategory"
                className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </motion.div>

      {/* Track Container */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full overflow-hidden select-none"
      >
        {/* Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-30" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#080808] to-transparent z-30" />

        {/* Viewport */}
        <div className="overflow-hidden py-4 cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex gap-3 sm:gap-5 px-4 touch-pan-y">
            {filteredWorks.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedVideo(item)}
                className="!w-[140px] xs:!w-[160px] sm:!w-[190px] md:!w-[220px] lg:!w-[250px] flex-shrink-0"
              >
                <div className="group relative w-full aspect-[9/16] rounded-[20px] sm:rounded-[26px] border border-white/15 bg-[#0d0d0d] overflow-hidden shadow-xl transition-colors duration-300 hover:border-white/40 cursor-pointer md:cursor-none">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20">
                    <span className="rounded-full border border-white/20 bg-black/80 px-2 py-0.5 text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-white">
                      {item.category}
                    </span>
                  </div>

                  {/* Info Overlay */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[8px] sm:text-[9px] font-mono tracking-widest text-white/70 border border-white/15 rounded-full px-2 py-0.5 bg-black/60">
                        {item.duration}
                      </span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-white leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Cursor PLAY */}
      {mounted &&
        createPortal(
          <div
            ref={cursorRef}
            className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold tracking-widest text-white mix-blend-difference transform-gpu"
            style={{
              transform: "translate3d(-100px, -100px, 0) scale(0)",
              opacity: 0,
              transition: "opacity 0.15s ease",
            }}
          >
            PLAY
          </div>,
          document.body
        )}

      {/* 🎬 Vertical Video Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedVideo && (
              <motion.div
                variants={modalBackdropVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={() => setSelectedVideo(null)}
                className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4"
              >
                <motion.div
                  variants={modalContentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[380px] sm:max-w-[420px] max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl border border-white/15 bg-[#111] overflow-hidden shadow-2xl"
                >
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="absolute top-3 right-3 z-30 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-black/70 text-white border border-white/20 hover:bg-white hover:text-black transition-all duration-300 text-xs sm:text-sm backdrop-blur-md"
                    aria-label="Close modal"
                  >
                    ✕
                  </button>

                  <div className="relative w-full aspect-[9/16] max-h-[70vh] bg-black">
                    <iframe
                      src={`${selectedVideo.youtubeUrl}?autoplay=1`}
                      title={selectedVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-none"
                    />
                  </div>

                  <div className="p-4 flex flex-col gap-2 border-t border-white/10 bg-[#0a0a0a]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                        {selectedVideo.category} • {selectedVideo.year}
                      </span>
                      <span className="text-[10px] font-mono text-white/70 border border-white/10 rounded-full px-2.5 py-0.5 bg-white/5">
                        {selectedVideo.duration}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold uppercase text-white leading-tight line-clamp-2">
                      {selectedVideo.title}
                    </h3>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

export default FeaturedCarousel;