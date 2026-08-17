import { motion } from "framer-motion";
import { contactFooterVariants } from "../../Animations/siteAnimations";

function Footer({ lang = "en" }) {
  const isAr = lang === "ar";

  return (
    <section className="relative overflow-hidden bg-[#080808] pb-10 px-3 sm:px-6 md:px-8">
      {/* Animated Footer Container */}
      <motion.footer
        variants={contactFooterVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 w-full border-t border-white/10 pt-8 pb-0 text-[10px] sm:text-xs text-white/40 uppercase tracking-[0.18em] sm:tracking-[0.25em]"
      >
        <div className="mx-auto max-w-[1200px] pl-12 sm:pl-16 md:pl-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left rtl:sm:text-right pr-2 sm:pr-0">
          <p>
            © {new Date().getFullYear()} SAMEH.{" "}
            {isAr ? "جميع الحقوق محفوظة." : "ALL RIGHTS RESERVED."}
          </p>
          
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              {isAr
                ? "متاح للعمل الحر والمشاريع"
                : "AVAILABLE FOR FREELANCE & PROJECTS"}
            </span>
          </div>
        </div>
      </motion.footer>
    </section>
  );
}

export default Footer;