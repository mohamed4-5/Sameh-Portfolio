import { motion } from "framer-motion";
import {
  indicatorContainerVariants,
  indicatorLineVariants,
  indicatorTextVariants,
} from "../../Animations/siteAnimations";

function SectionIndicator({ number, label = "CINEMATIC" }) {
  return (
    <motion.div
      variants={indicatorContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="
        absolute
        left-2
        sm:left-4
        md:left-6
        lg:left-10
        flex
        flex-col
        items-center
        justify-between
        min-h-[280px]
        sm:min-h-[320px]
        z-20
        pointer-events-none
      "
      style={{
        top: "var(--navbar-height)",
        bottom: "32px",
      }}
    >
      {/* Top Line & Label */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          variants={indicatorLineVariants}
          className="h-6 sm:h-8 lg:h-10 w-px bg-white/20 origin-top"
        />

        <motion.span
          variants={indicatorTextVariants}
          style={{ writingMode: "vertical-rl" }}
          className="
            my-3
            sm:my-4
            lg:my-6
            text-[8px]
            xs:text-[9px]
            sm:text-[10px]
            lg:text-xs
            tracking-[0.3em]
            sm:tracking-[0.45em]
            md:tracking-[0.6em]
            lg:tracking-[0.8em]
            text-white/35
            select-none
            whitespace-nowrap
          "
        >
          {label}
        </motion.span>
      </div>

      {/* Middle Line */}
      <motion.div
        variants={indicatorLineVariants}
        className="flex-1 w-px bg-white/20 my-4 lg:my-6 min-h-[24px] origin-top"
      />

      {/* Bottom Number */}
      <motion.span
        variants={indicatorTextVariants}
        className="
          shrink-0
          text-[10px]
          sm:text-xs
          lg:text-sm
          text-white/30
          select-none
        "
      >
        {number}
      </motion.span>
    </motion.div>
  );
}

export default SectionIndicator;