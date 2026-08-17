import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navbarAnimation } from "../../Animations/siteAnimations";

function Navbar({ lang, setLang }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { name: lang === "ar" ? "عني" : "ABOUT", href: "#about" },
    { name: lang === "ar" ? "خدماتي" : "SERVICES", href: "#services" },
    { name: lang === "ar" ? "أعمالي" : "WORK", href: "#work" },
    { name: lang === "ar" ? "خطوات العمل" : "PROCESS", href: "#process" },
    { name: lang === "ar" ? "تواصل معي" : "CONTACT", href: "#contact" },
  ];

  const toggleLanguage = () => {
    setLang((prevLang) => (prevLang === "en" ? "ar" : "en"));
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -40% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <>
      <motion.header
        variants={navbarAnimation}
        initial="hidden"
        animate="visible"
        className="fixed top-4 left-0 w-full z-50 flex justify-center px-2"
      >
        <nav
          className="
            relative
            w-[95%]
            max-w-[1100px]
            flex
            items-center
            justify-between
            rounded-full
            border
            border-white/10
            bg-white/5
            backdrop-blur-2xl
            px-5
            sm:px-6
            lg:px-8
            py-3
          "
        >
          {/* Top Line Glow */}
          <div
            className="
              absolute
              top-0
              left-12
              right-12
              h-px
              bg-gradient-to-r
              from-transparent
              via-white/40
              to-transparent
              pointer-events-none
            "
          />

          {/* Logo (Left) */}
          <a
            href="#hero"
            className="
              text-xl
              sm:text-2xl
              font-bold
              tracking-wide
              transition
              hover:opacity-80
            "
          >
            Sameh
            <span className="text-white/50">.</span>
          </a>

          {/* Center Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-8 xl:gap-10 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`
                      relative
                      text-[14px]
                      xl:text-[15px]
                      font-medium
                      transition-all
                      duration-300
                      after:absolute
                      after:left-1/2
                      after:-translate-x-1/2
                      after:-bottom-2
                      after:h-[2px]
                      after:bg-white
                      after:transition-all
                      after:duration-300
                      ${
                        isActive
                          ? "text-white after:w-full"
                          : "text-white/60 hover:text-white after:w-0 hover:after:w-full"
                      }
                    `}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Side: Language Toggle Button & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="
                inline-flex
                items-center
                justify-center
                px-4
                py-1.5
                text-xs
                font-semibold
                uppercase
                tracking-widest
                rounded-full
                border
                border-white/20
                bg-white/10
                text-white
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
                hover:border-white
                hover:shadow-[0_0_15px_rgba(255,255,255,0.25)]
              "
            >
              {lang === "en" ? "EN" : "AR"}
            </button>

            {/* Hamburger Button (Mobile) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                lg:hidden
                relative
                h-8
                w-8
                flex
                flex-col
                justify-center
                items-center
              "
              aria-label="Toggle Menu"
            >
              <span
                className={`
                  absolute
                  h-[2px]
                  w-6
                  bg-white
                  rounded-full
                  transition-all
                  duration-300
                  ${isOpen ? "rotate-45" : "-translate-y-2"}
                `}
              />

              <span
                className={`
                  absolute
                  h-[2px]
                  w-6
                  bg-white
                  rounded-full
                  transition-all
                  duration-300
                  ${isOpen ? "opacity-0" : ""}
                `}
              />

              <span
                className={`
                  absolute
                  h-[2px]
                  w-6
                  bg-white
                  rounded-full
                  transition-all
                  duration-300
                  ${isOpen ? "-rotate-45" : "translate-y-2"}
                `}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Overlay (Mobile) */}
      <div
        onClick={() => setIsOpen(false)}
        className={`
          fixed
          inset-0
          z-40
          bg-black/50
          backdrop-blur-sm
          transition-all
          duration-300
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      {/* Mobile Menu */}
      <div
        className={`
          fixed
          top-24
          left-1/2
          -translate-x-1/2
          z-50
          w-[92%]
          max-w-[420px]
          rounded-3xl
          border
          border-white/10
          bg-[#111]/95
          backdrop-blur-2xl
          overflow-hidden
          transition-all
          duration-300
          ${
            isOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-6 pointer-events-none"
          }
        `}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`
                block
                px-6
                py-5
                border-b
                border-white/5
                transition-all
                duration-300
                ${
                  isActive
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              {link.name}
            </a>
          );
        })}
      </div>
    </>
  );
}

export default Navbar;