import { motion, type Variants } from "framer-motion";
import ShadowCamels from "../../assets/images/Shadow-camel.webp";
import { Link } from "react-router-dom";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MotionLink = motion.create(Link);

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.3 } },
};

const camels: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.4, ease } },
};

const blurUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

const popIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 16 },
  },
};

export default function CtaSection() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="relative flex flex-col justify-center items-center"
    >
      <motion.img
        variants={camels}
        className="mt-10 md:mt-20 w-full"
        src={ShadowCamels}
        alt="Shadow Camels"
      />
      <motion.p
        variants={blurUp}
        className="absolute mb-16 md:mb-28 font-DmSans text-sm md:text-base"
      >
        What are you waiting for?
      </motion.p>
      <MotionLink
        variants={popIn}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="font-andalus text-3xl md:text-5xl lg:text-6xl link-underline"
        to="/tour"
      >
        Book a Jawlah
      </MotionLink>
    </motion.section>
  );
}