import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import ArrowDown from "../../assets/icons/arrow-down.png";
import Brand from "../../components/ui/LogoSecondary";
import LogoJawlah from "../../assets/logos/Jawlah.webp";
import DesertAndCamels from "../../assets/images/Desert-and-Camels.webp";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const wipeRight: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.3, ease } },
};

export default function Hero() {

  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <>
      <div className="hidden lg:block mx-8 border-b">
        <motion.img
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mt-26 w-[22%] object-contain"
          src={LogoJawlah}
          alt="Jawlah Main Logo"
        />
      </div>

      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-6 md:mx-12 pt-24 md:pt-28 lg:pt-0 lg:ml-[53%] lg:mr-40"
      >
        <motion.h1 variants={fadeUp} className="section-title">
          About <Brand />
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-justify mt-2 font-DmSans font-normal text-base md:text-xl"
        >
          offers authentic desert adventure across the desert, allowing you to
          enjoy the beauty of the dunes, peaceful moments, and traditional
          desert life guided by local experts.
        </motion.p>

        <motion.a
          variants={fadeUp}
          href="#BehindJawlah"
          aria-label="Scroll down"
          className="inline-block"
        >
          <motion.img
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 md:w-14 lg:w-[30%] mt-4 lg:ml-7"
            src={ArrowDown}
            alt=""
          />
        </motion.a>
      </motion.section>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex justify-center w-full"
      >
        <motion.div
          ref={frameRef}
          variants={wipeRight}
          className="w-[95%] overflow-hidden rounded-r-4xl md:rounded-r-[80px] lg:rounded-r-[128px] mt-6 md:mt-10"
        >
          <motion.img
            style={{ y, scale: 1.2 }}
            className="w-full"
            src={DesertAndCamels}
            alt="Desert and Camels"
            loading="eager"
          />
        </motion.div>
      </motion.div>
    </>
  );
}