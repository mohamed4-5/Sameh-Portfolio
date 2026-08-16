import { motion } from "framer-motion";
import SectionIndicator from "../../components/SectionIndicator/SectionIndicator";
import {
  contactHeaderVariants,
  contactCapsuleVariants,
} from "../../Animations/siteAnimations";

const contactLinks = [
  { id: "gmail", name: "Gmail", value: "contact@sameh.com", href: "mailto:contact@sameh.com", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
  { id: "whatsapp", name: "WhatsApp", value: "+20 100 000 0000", href: "https://wa.me/201000000000", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.48 1.332 5.001l-1.416 5.169 5.295-1.388c1.464.798 3.114 1.218 4.776 1.219h.004c5.505 0 9.988-4.478 9.989-9.985 0-2.669-1.038-5.176-2.925-7.062a9.924 9.924 0 00-7.065-2.938zm5.836 14.129c-.247.692-1.229 1.328-1.999 1.489-.527.11-1.214.2-3.53-.761-2.964-1.229-4.872-4.244-5.02-4.44-.148-.197-1.202-1.6-1.202-3.051 0-1.452.761-2.164 1.033-2.46.271-.296.592-.37.789-.37.197 0 .395.002.567.01.185.009.432-.07.678.518.247.592.839 2.046.913 2.194.074.148.123.321.025.518-.099.197-.148.321-.296.494-.148.173-.311.388-.444.521-.148.148-.303.309-.13.606.173.296.769 1.27 1.652 2.057 1.135 1.011 2.092 1.325 2.388 1.472.296.148.469.123.642-.074.173-.197.74-.863.938-1.16.197-.296.395-.247.666-.148.271.099 1.726.814 2.022.962.296.148.494.222.567.345.074.123.074.715-.173 1.407z" /></svg> },
  { id: "youtube", name: "YouTube", value: "Sameh Visuals", href: "https://youtube.com", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
  { id: "tiktok", name: "TikTok", value: "@sameh_visuals", href: "https://tiktok.com", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.31 1.53-1.31 2.53 0 .7.26 1.39.72 1.9.72.8 1.83 1.18 2.87 1.04.99-.11 1.88-.72 2.33-1.6.38-.72.5-1.57.48-2.38l.04-12.79z"/></svg> },
  { id: "instagram", name: "Instagram", value: "@sameh_visuals", href: "https://instagram.com", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
  { id: "twitter", name: "Twitter / X", value: "@sameh_visuals", href: "https://x.com", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  { id: "facebook", name: "Facebook", value: "Sameh Visuals", href: "https://facebook.com", icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
];

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] pb-12 px-3 sm:px-6 md:px-8"
      style={{ paddingTop: "var(--navbar-height)" }}
    >
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />
      
      {/* Glow */}
      <div className="absolute right-[-180px] md:right-[-220px] bottom-0 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] md:h-[600px] md:w-[600px] rounded-full bg-white/[0.03] blur-[100px] sm:blur-[120px] xl:blur-[180px] pointer-events-none transform-gpu" />

      <SectionIndicator label="CONTACT" number="06" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] pl-10 pr-4 sm:pl-20 mt-2 sm:mt-4 mb-8 sm:mb-12">
        
        <motion.div
          variants={contactHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-8 sm:mb-10 will-change-transform transform-gpu"
        >
          <span className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-white/45">
            Contact
          </span>

          {/* العنوان الرئيسي بشكل متناسق ومستجيب */}
          <h2 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            LET'S MAKE SOMETHING <br className="hidden sm:inline" />
            <span className="text-white/80">WORTH WATCHING.</span>
          </h2>

          {/* الجملة الوصفية كفقرة مستقلة بأسلوب وأحجام متناسقة */}
          <p className="mt-3 text-sm sm:text-base md:text-lg text-white/50 max-w-2xl font-light leading-relaxed">
            Have a project, campaign or idea in mind? Let's turn it into something people remember.
          </p>
        </motion.div>

        {/* أزرار وسائل التواصل */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          {contactLinks.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Contact me via ${item.name}`}
              variants={contactCapsuleVariants}
              initial="hidden"
              whileInView="visible"
              custom={idx}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 sm:gap-4 rounded-full border border-white/10 bg-[#121212] px-4 sm:px-6 py-3 sm:py-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/50 hover:bg-white hover:text-black hover:shadow-[0_12px_30px_rgba(255,255,255,0.15)] will-change-transform transform-gpu"
            >
              {/* Icon Circle */}
              <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-white transition-colors duration-300 group-hover:bg-black group-hover:text-white">
                {item.icon}
              </span>

              {/* Text Info */}
              <div className="flex flex-col pr-1 text-left">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/40 group-hover:text-black/60 transition-colors">
                  {item.name}
                </span>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-white group-hover:text-black transition-colors">
                  {item.value}
                </span>
              </div>

              {/* Arrow Indicator */}
              <span className="text-xs sm:text-sm text-white/40 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ml-auto sm:ml-2">
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;