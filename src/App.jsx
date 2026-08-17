import { useRef, useEffect, useState } from "react";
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
  const [lang, setLang] = useState("en");

  // 1. تحديث اتجاه الصفحة (RTL / LTR) ولغة HTML تلقائياً
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // 2. توحيد حلقة الأنيميشن (RAF)
  useEffect(() => {
    function update(data) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
  }, []);

  // 3. معالجة سكرول اللينكات الداخلية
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
            offset: 0,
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
      autoRaf={false}
      options={{
        lerp: 0.09,
        smoothWheel: true,
        syncTouch: false,
      }}
      className={lang === "ar" ? "lang-ar" : "lang-en"}
    >
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} setLang={setLang} />
      <About lang={lang} setLang={setLang} />
      <WhatIOffer lang={lang} setLang={setLang} />
      <Work lang={lang} setLang={setLang} />
      <Process lang={lang} setLang={setLang} />
      <Contact lang={lang} setLang={setLang} />
      <CustomCursor />
      <Footer lang={lang} setLang={setLang} />
    </ReactLenis>
  );
}

export default App;