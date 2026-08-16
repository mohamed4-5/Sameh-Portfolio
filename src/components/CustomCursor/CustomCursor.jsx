import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isGlobalHidden, setIsGlobalHidden] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 22, stiffness: 200, mass: 0.6 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const observer = new MutationObserver(() => {
      setIsGlobalHidden(document.body.classList.contains("hide-global-cursor"));
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest(
        "a, button, input, textarea, [role='button'], .cursor-pointer"
      );
      setIsHovered(!!isInteractive);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []); // ⚡ لغينا الـ dependencies الزيادة عشان الـ Event listeners تثبت مرة واحدة بس

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* 1. الحلقة المضيئة الخارجية */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white/40 bg-white/[0.03] backdrop-blur-[1px] pointer-events-none shadow-[0_0_25px_rgba(255,255,255,0.25)]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isGlobalHidden ? 0 : 1,
          opacity: isGlobalHidden ? 0 : 1,
          width: isHovered ? 64 : 40,
          height: isHovered ? 64 : 40,
          backgroundColor: isHovered
            ? "rgba(255, 255, 255, 0.12)"
            : "rgba(255, 255, 255, 0.03)",
          borderColor: isHovered
            ? "rgba(255, 255, 255, 0.8)"
            : "rgba(255, 255, 255, 0.3)",
          boxShadow: isHovered
            ? "0 0 35px rgba(255, 255, 255, 0.45)"
            : "0 0 20px rgba(255, 255, 255, 0.15)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* 2. النقطة الدقيقة المركزية */}
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-white pointer-events-none shadow-[0_0_10px_#fff]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isGlobalHidden || isHovered ? 0 : 1,
          opacity: isGlobalHidden ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}

export default CustomCursor;