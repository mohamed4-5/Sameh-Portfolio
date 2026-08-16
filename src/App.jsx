import { useRef, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import WhatIOffer from "./sections/WhatIOffer/WhatIOffer";
import Work from "./sections/Work/Work";
import Process from "./sections/Process/Process";
import Contact from "./sections/Contact/Contact";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Footer from "./components/Footer/Footer";
import { ReactLenis } from "lenis/react";
import { frame } from "framer-motion";

function App() {
  const lenisRef = useRef();

  // 1. توحيد حلقة الأنيميشن (RAF) بين Lenis و Framer Motion للقضاء على التقل
  useEffect(() => {
    function update(data) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
  }, []);

  // 2. معالجة سكرول اللينكات الداخلية
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const targetLink = e.target.closest("a");
      if (!targetLink) return;

      const href = targetLink.getAttribute("href");

      if (href && href.startsWith("#") && href.length > 1) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();

          lenisRef.current?.lenis?.scrollTo(targetElement, {
            offset: 0, // 👈 القيمة بالسالب لترك مسافة للـ Navbar الثابت
            duration: 1.2,
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      autoRaf={false} // 👈 إيقاف الـ RAF الداخلي والاعتماد على frame.update
      options={{
        lerp: 0.09, // 👈 استجابة أسرع وأخف للماوس مقارنة بـ duration
        smoothWheel: true,
        syncTouch: false, // 👈 تعطيل التنعيم على الموبايل لضمان أداء سلس 60fps
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <WhatIOffer />
      <Work/>
      <Process />
      <Contact />
      <CustomCursor />
      <Footer />
    </ReactLenis>
  );
}

export default App;